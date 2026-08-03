// Executes one AI agent action, gated by a risk-scoring / human-in-the-loop
// (HITL) approval step for anything above a safety threshold.
//
// Ported down from the execute-agent-action pattern proven out in the
// officedroid-full Lovable project: same risk-scoring shape, same
// agent_approvals + orchestrator_events tables, same dual-mode auth
// (browser JWT or server-to-server business_id) — trimmed to the three
// agents this app currently implements real handlers for: Receptionist,
// InvoiceBot, BookingBot, QuoteBot.
//
// Deploy with: supabase functions deploy execute-agent-action

import { serve } from 'https://deno.land/std@0.190.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const logStep = (step: string, details?: Record<string, unknown>) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : ''
  console.log(`[EXECUTE-AGENT-ACTION] ${step}${detailsStr}`)
}

// ============== RISK SCORING ==============
// Base risk per agent.action_type. Anything scoring > 0.5 requires human
// approval instead of executing immediately.
const BASE_RISK_SCORES: Record<string, Record<string, number>> = {
  receptionist: {
    check_availability: 0.0,
  },
  invoicebot: {
    send_invoice: 0.7,
    chase_invoice: 0.5,
  },
  bookingbot: {
    create_booking: 0.25,
  },
  quotebot: {
    send_quote: 0.6,
  },
}

const ALWAYS_SAFE_ACTIONS = new Set(['receptionist.check_availability'])

function calculateRiskScore(
  agentId: string,
  actionType: string,
  context: Record<string, unknown>,
): { score: number; reasoning: string } {
  const actionKey = `${agentId}.${actionType}`

  if (ALWAYS_SAFE_ACTIONS.has(actionKey)) {
    return { score: 0, reasoning: 'Read-only action — no risk.' }
  }

  const baseScore = BASE_RISK_SCORES[agentId]?.[actionType] ?? 0.3
  let score = baseScore
  const reasons: string[] = []

  // Amounts are in pence/cents.
  const amount = context.amount_cents as number | undefined
  if (typeof amount === 'number') {
    if (amount > 100000) {
      score = Math.min(1, score + 0.2)
      reasons.push(`High value: £${(amount / 100).toFixed(2)}`)
    } else if (amount > 50000) {
      score = Math.min(1, score + 0.1)
      reasons.push(`Medium value: £${(amount / 100).toFixed(2)}`)
    }
  }

  if (context.is_first_contact) {
    score = Math.min(1, score + 0.1)
    reasons.push('First interaction with this contact')
  }

  if (reasons.length === 0) {
    reasons.push(`Standard ${actionType.replace(/_/g, ' ')} action`)
  }

  return { score: Math.round(score * 100) / 100, reasoning: reasons.join('; ') }
}

// deno-lint-ignore no-explicit-any
type SupabaseClient = any

type ActionHandler = (
  supabase: SupabaseClient,
  businessId: string,
  context: Record<string, unknown>,
) => Promise<{ success: boolean; result?: unknown; error?: string }>

async function handleCheckAvailability(supabase: SupabaseClient, businessId: string, context: Record<string, unknown>) {
  const { starts_at, ends_at } = context as { starts_at: string; ends_at: string }
  const { data: conflicts, error } = await supabase
    .from('bookings')
    .select('id, title, starts_at, ends_at')
    .eq('business_id', businessId)
    .neq('status', 'cancelled')
    .lt('starts_at', ends_at)
    .gt('ends_at', starts_at)

  if (error) return { success: false, error: error.message }
  return { success: true, result: { available: conflicts.length === 0, conflicts } }
}

async function handleSendInvoice(supabase: SupabaseClient, businessId: string, context: Record<string, unknown>) {
  const { invoice_id } = context as { invoice_id: string }
  const { error } = await supabase
    .from('invoices')
    .update({ status: 'sent' })
    .eq('id', invoice_id)
    .eq('business_id', businessId)

  if (error) return { success: false, error: error.message }
  return { success: true, result: { invoice_id, status: 'sent' } }
}

async function handleChaseInvoice(supabase: SupabaseClient, businessId: string, context: Record<string, unknown>) {
  const { invoice_id } = context as { invoice_id: string }
  // No email provider is wired up yet — this records the chase as an
  // audited action so the flow is demonstrable end-to-end. Swap in a real
  // send (Resend/Mailgun) here once a provider is configured.
  await supabase.from('orchestrator_events').insert({
    business_id: businessId,
    event_type: 'invoice_chased',
    severity: 'info',
    title: 'InvoiceBot sent a payment chase message',
    agent_id: 'invoicebot',
    metadata: { invoice_id },
  })
  return { success: true, result: { invoice_id, chased: true } }
}

async function handleCreateBooking(supabase: SupabaseClient, businessId: string, context: Record<string, unknown>) {
  const { client_id, title, starts_at, ends_at } = context as {
    client_id?: string
    title: string
    starts_at: string
    ends_at: string
  }
  const { data, error } = await supabase
    .from('bookings')
    .insert({ business_id: businessId, client_id: client_id ?? null, title, starts_at, ends_at })
    .select('id')
    .single()

  if (error) return { success: false, error: error.message }
  return { success: true, result: { booking_id: data.id } }
}

async function handleSendQuote(supabase: SupabaseClient, businessId: string, context: Record<string, unknown>) {
  const { quote_id } = context as { quote_id: string }
  const { error } = await supabase
    .from('quotes')
    .update({ status: 'sent' })
    .eq('id', quote_id)
    .eq('business_id', businessId)

  if (error) return { success: false, error: error.message }
  return { success: true, result: { quote_id, status: 'sent' } }
}

const HANDLERS: Record<string, Record<string, ActionHandler>> = {
  receptionist: { check_availability: handleCheckAvailability },
  invoicebot: { send_invoice: handleSendInvoice, chase_invoice: handleChaseInvoice },
  bookingbot: { create_booking: handleCreateBooking },
  quotebot: { send_quote: handleSendQuote },
}

interface AgentActionPayload {
  agent_id: string
  action_type: string
  context: Record<string, unknown>
  business_id?: string
  skip_approval?: boolean
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? ''
  const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  const supabase = createClient(supabaseUrl, supabaseServiceKey)

  try {
    const payload: AgentActionPayload = await req.json()
    const { agent_id, action_type, context, skip_approval } = payload
    let businessId: string | undefined

    logStep('Received action request', { agent_id, action_type })

    if (!agent_id || !action_type || !context) {
      throw new Error('Missing required fields: agent_id, action_type, context')
    }

    // Dual-mode auth: browser calls carry a user JWT; server-to-server
    // calls (cron jobs, future automation) pass business_id directly.
    const authHeader = req.headers.get('Authorization')
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.replace('Bearer ', '')
      const { data: userData, error: authError } = await supabase.auth.getUser(token)
      if (!authError && userData?.user) {
        const { data: membership } = await supabase
          .from('memberships')
          .select('business_id')
          .eq('user_id', userData.user.id)
          .limit(1)
          .maybeSingle()
        businessId = membership?.business_id
      } else if (payload.business_id) {
        businessId = payload.business_id
      } else {
        return new Response(JSON.stringify({ success: false, error: 'Invalid authentication' }), {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        })
      }
    } else if (payload.business_id) {
      businessId = payload.business_id
    }

    if (!businessId) {
      throw new Error('business_id required — provide Authorization header or business_id')
    }

    const { data: allocation } = await supabase
      .from('agent_allocations')
      .select('is_enabled')
      .eq('business_id', businessId)
      .eq('agent_id', agent_id)
      .maybeSingle()

    if (allocation && !allocation.is_enabled) {
      throw new Error(`Agent ${agent_id} is disabled for this business`)
    }

    const agentHandlers = HANDLERS[agent_id]
    const handler = agentHandlers?.[action_type]
    if (!handler) {
      throw new Error(`Unknown action: ${agent_id}.${action_type}`)
    }

    if (!skip_approval) {
      const { score: riskScore, reasoning } = calculateRiskScore(agent_id, action_type, context)
      logStep('Risk score calculated', { riskScore, reasoning })

      if (riskScore > 0.5) {
        const { data: approval, error: approvalError } = await supabase
          .from('agent_approvals')
          .insert({
            business_id: businessId,
            agent_id,
            action_type,
            action_data: context,
            reasoning,
            risk_score: riskScore,
            status: 'pending',
          })
          .select('id')
          .single()

        if (approvalError) throw new Error(approvalError.message)

        await supabase.from('orchestrator_events').insert({
          business_id: businessId,
          event_type: 'approval_required',
          severity: 'warning',
          title: `Approval needed: ${agent_id} wants to ${action_type.replace(/_/g, ' ')}`,
          agent_id,
          metadata: { approval_id: approval.id, risk_score: riskScore, reasoning },
        })

        return new Response(
          JSON.stringify({
            success: true,
            result: { pending_approval: true, approval_id: approval.id, risk_score: riskScore, reasoning },
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 202 },
        )
      }
    }

    const outcome = await handler(supabase, businessId, context)

    await supabase.from('audit_logs').insert({
      business_id: businessId,
      action: `${agent_id}.${action_type}`,
      metadata: { context, outcome },
    })

    if (outcome.success) {
      await supabase.from('orchestrator_events').insert({
        business_id: businessId,
        event_type: 'agent_action_completed',
        severity: 'info',
        title: `${agent_id} completed ${action_type.replace(/_/g, ' ')}`,
        agent_id,
        metadata: { context, result: outcome.result },
      })
    }

    return new Response(JSON.stringify(outcome), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: outcome.success ? 200 : 400,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    logStep('Error', { message })
    return new Response(JSON.stringify({ success: false, error: message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
