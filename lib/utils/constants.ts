import type { Employee } from './types'

export const EMPLOYEES: Employee[] = [
  {
    id: 'quotebot',
    name: 'QuoteBot',
    type: 'quotebot',
    description: 'Generate professional quotes instantly',
    icon: '📋',
    tier: 'starter',
    status: 'active',
  },
  {
    id: 'invoicebot',
    name: 'InvoiceBot',
    type: 'invoicebot',
    description: 'Create and track invoices automatically',
    icon: '💰',
    tier: 'starter',
    status: 'active',
  },
  {
    id: 'bookingbot',
    name: 'BookingBot',
    type: 'bookingbot',
    description: 'Manage appointments and calendar',
    icon: '📅',
    tier: 'professional',
    status: 'active',
  },
  {
    id: 'reviewbot',
    name: 'ReviewBot',
    type: 'reviewbot',
    description: 'Collect and manage customer reviews',
    icon: '⭐',
    tier: 'professional',
    status: 'active',
  },
  {
    id: 'contractbot',
    name: 'ContractBot',
    type: 'contractbot',
    description: 'Generate legal contracts and agreements',
    icon: '📄',
    tier: 'enterprise',
    status: 'active',
  },
  {
    id: 'tradespa',
    name: 'Trades PA',
    type: 'tradespa',
    description: 'Your AI personal assistant that coordinates everything',
    icon: '🤖',
    tier: 'enterprise',
    status: 'active',
  },
]

export const TIER_LIMITS = {
  starter: {
    employees: ['quotebot', 'invoicebot'],
    quotesPerMonth: 9999,
    invoicesPerMonth: 50,
  },
  professional: {
    employees: ['quotebot', 'invoicebot', 'bookingbot', 'reviewbot'],
    quotesPerMonth: 9999,
    invoicesPerMonth: 9999,
    bookingsPerMonth: 9999,
  },
  enterprise: {
    employees: ['quotebot', 'invoicebot', 'bookingbot', 'reviewbot', 'contractbot', 'tradespa'],
    quotesPerMonth: 9999,
    invoicesPerMonth: 9999,
    bookingsPerMonth: 9999,
    contractsPerMonth: 9999,
  },
}
