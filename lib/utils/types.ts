import type { User } from '@supabase/supabase-js'

export interface Employee {
  id: string
  name: string
  type: EmployeeType
  description: string
  icon: string
  tier: 'starter' | 'professional' | 'enterprise'
  status: 'active' | 'inactive' | 'locked'
}

export type EmployeeType =
  | 'quotebot'
  | 'invoicebot'
  | 'bookingbot'
  | 'reviewbot'
  | 'contractbot'
  | 'tradespa'

export interface Subscription {
  id: string
  user_id: string
  stripe_customer_id: string
  stripe_subscription_id: string
  status: 'active' | 'canceled' | 'past_due' | 'incomplete'
  price_id: string
  current_period_end: string
  created_at: string
  updated_at: string
}

export interface UsageLog {
  id: string
  user_id: string
  employee_type: EmployeeType
  tokens_used: number
  created_at: string
}

export interface ActivityItem {
  id: string
  user_id: string
  employee_type: EmployeeType
  action: string
  description: string
  created_at: string
}

export interface Stats {
  quotesGenerated: number
  invoicesCreated: number
  bookingsManaged: number
  reviewsCollected: number
  totalRevenue: number
  activeSubscription: boolean
}
