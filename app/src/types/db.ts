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
