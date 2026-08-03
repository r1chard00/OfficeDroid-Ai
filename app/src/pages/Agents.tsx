import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { AGENT_REGISTRY } from '../agents'
import type { AgentAllocation, AgentApproval, OrchestratorEvent } from '../types/db'

export default function Agents() {
  const { business, session } = useAuth()
  const [allocations, setAllocations] = useState<AgentAllocation[]>([])
  const [approvals, setApprovals] = useState<AgentApproval[]>([])
  const [events, setEvents] = useState<OrchestratorEvent[]>([])
  const [busyApprovalId, setBusyApprovalId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function loadAll() {
    if (!business) return
    const [{ data: allocData }, { data: approvalData }, { data: eventData }] = await Promise.all([
      supabase.from('agent_allocations').select('*').eq('business_id', business.id),
      supabase
        .from('agent_approvals')
        .select('*')
        .eq('business_id', business.id)
        .eq('status', 'pending')
        .order('created_at', { ascending: false }),
      supabase
        .from('orchestrator_events')
        .select('*')
        .eq('business_id', business.id)
        .order('created_at', { ascending: false })
        .limit(20),
    ])
    setAllocations((allocData as AgentAllocation[]) ?? [])
    setApprovals((approvalData as AgentApproval[]) ?? [])
    setEvents((eventData as OrchestratorEvent[]) ?? [])
  }

  useEffect(() => {
    loadAll()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [business])

  function isEnabled(agentId: string) {
    const allocation = allocations.find((a) => a.agent_id === agentId)
    return allocation?.is_enabled ?? true
  }

  async function toggleAgent(agentId: string) {
    if (!business) return
    const existing = allocations.find((a) => a.agent_id === agentId)
    if (existing) {
      await supabase
        .from('agent_allocations')
        .update({ is_enabled: !existing.is_enabled })
        .eq('id', existing.id)
    } else {
      await supabase
        .from('agent_allocations')
        .insert({ business_id: business.id, agent_id: agentId, is_enabled: false })
    }
    loadAll()
  }

  async function handleApprove(approval: AgentApproval) {
    setError(null)
    setBusyApprovalId(approval.id)
    try {
      const { error: invokeError } = await supabase.functions.invoke('execute-agent-action', {
        body: {
          agent_id: approval.agent_id,
          action_type: approval.action_type,
          context: approval.action_data,
          business_id: business?.id,
          skip_approval: true,
        },
        headers: session ? { Authorization: `Bearer ${session.access_token}` } : undefined,
      })
      if (invokeError) throw invokeError
      await supabase
        .from('agent_approvals')
        .update({ status: 'approved', resolved_at: new Date().toISOString() })
        .eq('id', approval.id)
      loadAll()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to execute action')
    } finally {
      setBusyApprovalId(null)
    }
  }

  async function handleReject(approval: AgentApproval) {
    setBusyApprovalId(approval.id)
    await supabase
      .from('agent_approvals')
      .update({ status: 'rejected', resolved_at: new Date().toISOString() })
      .eq('id', approval.id)
    setBusyApprovalId(null)
    loadAll()
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50 mb-1">Agents</h1>
      <p className="text-neutral-500 mb-6">Your AI team — anything risky waits for your approval.</p>

      {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {Object.values(AGENT_REGISTRY).map((agent) => (
          <div
            key={agent.id}
            className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4"
          >
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-medium text-neutral-900 dark:text-neutral-50">{agent.name}</h2>
              {agent.implemented ? (
                <button
                  onClick={() => toggleAgent(agent.id)}
                  className={`text-xs px-2 py-1 rounded-full ${
                    isEnabled(agent.id)
                      ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500'
                  }`}
                >
                  {isEnabled(agent.id) ? 'Enabled' : 'Disabled'}
                </button>
              ) : (
                <span className="text-xs px-2 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-400">
                  Coming soon
                </span>
              )}
            </div>
            <p className="text-sm text-neutral-500">{agent.description}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4">
          <h2 className="font-medium text-neutral-900 dark:text-neutral-50 mb-3">Waiting for your approval</h2>
          {approvals.length === 0 ? (
            <p className="text-sm text-neutral-400">Nothing pending.</p>
          ) : (
            <ul className="space-y-3">
              {approvals.map((approval) => (
                <li
                  key={approval.id}
                  className="text-sm border border-neutral-200 dark:border-neutral-800 rounded-lg p-3"
                >
                  <p className="font-medium text-neutral-800 dark:text-neutral-200">
                    {approval.agent_id} wants to {approval.action_type.replace(/_/g, ' ')}
                  </p>
                  <p className="text-neutral-400 text-xs mt-1">{approval.reasoning}</p>
                  <div className="flex gap-2 mt-2">
                    <button
                      disabled={busyApprovalId === approval.id}
                      onClick={() => handleApprove(approval)}
                      className="text-xs rounded-md bg-indigo-600 text-white px-2 py-1 hover:bg-indigo-500 disabled:opacity-50"
                    >
                      Approve
                    </button>
                    <button
                      disabled={busyApprovalId === approval.id}
                      onClick={() => handleReject(approval)}
                      className="text-xs rounded-md border border-neutral-300 dark:border-neutral-700 px-2 py-1 disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4">
          <h2 className="font-medium text-neutral-900 dark:text-neutral-50 mb-3">Activity</h2>
          {events.length === 0 ? (
            <p className="text-sm text-neutral-400">No agent activity yet.</p>
          ) : (
            <ul className="space-y-2">
              {events.map((event) => (
                <li key={event.id} className="text-sm">
                  <span className="text-neutral-700 dark:text-neutral-300">{event.title}</span>
                  <span className="text-neutral-400 text-xs block">
                    {new Date(event.created_at).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
