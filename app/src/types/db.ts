// Hand-written types mirroring supabase/migrations/0001_init.sql.
// Once a live Supabase project exists, regenerate with:
//   supabase gen types typescript --project-id <id> > src/types/db.ts
//
// NOTE: table shapes are written as plain (non-generic) object types on
// purpose, including `Update` (spelled out rather than `Partial<Row>`). A
// generic helper type here — even a built-in one like Partial<T> — breaks
// @supabase/supabase-js's overload inference for the whole table's
// .insert()/.update(), silently degrading it to `never`.

export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed'
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'void'
export type MembershipRole = 'owner' | 'admin' | 'staff'

export type Business = {
  id: string
  name: string
  sector: string
  created_at: string
}

export type Membership = {
  id: string
  business_id: string
  user_id: string
  role: MembershipRole
  created_at: string
}

export type Client = {
  id: string
  business_id: string
  name: string
  email: string | null
  phone: string | null
  notes: string | null
  created_at: string
}

export type Booking = {
  id: string
  business_id: string
  client_id: string | null
  staff_user_id: string | null
  title: string
  starts_at: string
  ends_at: string
  status: BookingStatus
  notes: string | null
  created_at: string
}

export type Invoice = {
  id: string
  business_id: string
  client_id: string | null
  number: string
  status: InvoiceStatus
  issue_date: string
  due_date: string | null
  created_at: string
}

export type InvoiceItem = {
  id: string
  invoice_id: string
  description: string
  quantity: number
  unit_price_cents: number
}

export type QuoteStatus = 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired'

export type Quote = {
  id: string
  business_id: string
  client_id: string | null
  number: string
  status: QuoteStatus
  notes: string | null
  valid_until: string | null
  created_at: string
}

export type QuoteItem = {
  id: string
  quote_id: string
  description: string
  quantity: number
  unit_price_cents: number
}

export type ApprovalStatus = 'pending' | 'approved' | 'rejected' | 'expired'
export type EventSeverity = 'info' | 'warning' | 'critical'

export type AgentAllocation = {
  id: string
  business_id: string
  agent_id: string
  is_enabled: boolean
  config: Record<string, unknown>
  created_at: string
}

export type AgentApproval = {
  id: string
  business_id: string
  agent_id: string
  action_type: string
  action_data: Record<string, unknown>
  reasoning: string | null
  risk_score: number
  status: ApprovalStatus
  expires_at: string
  created_at: string
  resolved_at: string | null
}

export type OrchestratorEvent = {
  id: string
  business_id: string
  event_type: string
  severity: EventSeverity
  title: string
  agent_id: string | null
  metadata: Record<string, unknown>
  created_at: string
  read_at: string | null
}

export type AuditLog = {
  id: string
  business_id: string
  actor_user_id: string | null
  action: string
  metadata: Record<string, unknown>
  created_at: string
}

export type Database = {
  public: {
    Tables: {
      businesses: {
        Row: Business
        Insert: { name: string; sector?: string }
        Update: { name?: string; sector?: string }
        Relationships: []
      }
      memberships: {
        Row: Membership
        Insert: { business_id: string; user_id: string; role?: MembershipRole }
        Update: { business_id?: string; user_id?: string; role?: MembershipRole }
        Relationships: []
      }
      clients: {
        Row: Client
        Insert: {
          business_id: string
          name: string
          email?: string | null
          phone?: string | null
          notes?: string | null
        }
        Update: {
          business_id?: string
          name?: string
          email?: string | null
          phone?: string | null
          notes?: string | null
        }
        Relationships: []
      }
      bookings: {
        Row: Booking
        Insert: {
          business_id: string
          client_id?: string | null
          staff_user_id?: string | null
          title: string
          starts_at: string
          ends_at: string
          status?: BookingStatus
          notes?: string | null
        }
        Update: {
          business_id?: string
          client_id?: string | null
          staff_user_id?: string | null
          title?: string
          starts_at?: string
          ends_at?: string
          status?: BookingStatus
          notes?: string | null
        }
        Relationships: []
      }
      invoices: {
        Row: Invoice
        Insert: {
          business_id: string
          client_id?: string | null
          number: string
          status?: InvoiceStatus
          issue_date?: string
          due_date?: string | null
        }
        Update: {
          business_id?: string
          client_id?: string | null
          number?: string
          status?: InvoiceStatus
          issue_date?: string
          due_date?: string | null
        }
        Relationships: []
      }
      invoice_items: {
        Row: InvoiceItem
        Insert: {
          invoice_id: string
          description: string
          quantity?: number
          unit_price_cents?: number
        }
        Update: {
          invoice_id?: string
          description?: string
          quantity?: number
          unit_price_cents?: number
        }
        Relationships: []
      }
      quotes: {
        Row: Quote
        Insert: {
          business_id: string
          client_id?: string | null
          number: string
          status?: QuoteStatus
          notes?: string | null
          valid_until?: string | null
        }
        Update: {
          business_id?: string
          client_id?: string | null
          number?: string
          status?: QuoteStatus
          notes?: string | null
          valid_until?: string | null
        }
        Relationships: []
      }
      quote_items: {
        Row: QuoteItem
        Insert: {
          quote_id: string
          description: string
          quantity?: number
          unit_price_cents?: number
        }
        Update: {
          quote_id?: string
          description?: string
          quantity?: number
          unit_price_cents?: number
        }
        Relationships: []
      }
      agent_allocations: {
        Row: AgentAllocation
        Insert: { business_id: string; agent_id: string; is_enabled?: boolean; config?: Record<string, unknown> }
        Update: { is_enabled?: boolean; config?: Record<string, unknown> }
        Relationships: []
      }
      agent_approvals: {
        Row: AgentApproval
        Insert: {
          business_id: string
          agent_id: string
          action_type: string
          action_data?: Record<string, unknown>
          reasoning?: string | null
          risk_score?: number
          status?: ApprovalStatus
          expires_at?: string
        }
        Update: { status?: ApprovalStatus; resolved_at?: string | null }
        Relationships: []
      }
      orchestrator_events: {
        Row: OrchestratorEvent
        Insert: {
          business_id: string
          event_type: string
          severity?: EventSeverity
          title: string
          agent_id?: string | null
          metadata?: Record<string, unknown>
        }
        Update: { read_at?: string | null }
        Relationships: []
      }
      audit_logs: {
        Row: AuditLog
        Insert: { business_id: string; actor_user_id?: string | null; action: string; metadata?: Record<string, unknown> }
        Update: Record<string, never>
        Relationships: []
      }
    }
    Views: { [_ in never]: never }
    Functions: {
      create_business_with_owner: {
        Args: { business_name: string; business_sector?: string }
        Returns: Business
      }
    }
  }
}
