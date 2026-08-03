// AI "employee" registry. Trimmed from the 8-agent design explored in
// earlier prototyping: Receptionist, InvoiceBot, and BookingBot have real
// handlers wired up in the execute-agent-action edge function; the rest
// are listed so the roadmap is visible but marked unimplemented.

export interface AgentInfo {
  id: string
  name: string
  description: string
  capabilities: string[]
  implemented: boolean
}

export const AGENT_REGISTRY: Record<string, AgentInfo> = {
  receptionist: {
    id: 'receptionist',
    name: 'Receptionist',
    description: 'Checks your calendar for conflicts before anything gets booked.',
    capabilities: ['check_availability'],
    implemented: true,
  },
  invoicebot: {
    id: 'invoicebot',
    name: 'InvoiceBot',
    description: 'Sends invoices and chases overdue payments — anything client-facing needs your approval first.',
    capabilities: ['send_invoice', 'chase_invoice'],
    implemented: true,
  },
  bookingbot: {
    id: 'bookingbot',
    name: 'BookingBot',
    description: 'Books appointments into your calendar.',
    capabilities: ['create_booking'],
    implemented: true,
  },
  quotebot: {
    id: 'quotebot',
    name: 'QuoteBot',
    description: 'Sends quotes for jobs — accepted quotes convert to an invoice with one click.',
    capabilities: ['send_quote'],
    implemented: true,
  },
  reminderbot: {
    id: 'reminderbot',
    name: 'ReminderBot',
    description: 'Sends booking confirmations and 24-hour reminders.',
    capabilities: ['send_confirmation', 'send_reminder'],
    implemented: false,
  },
  reviewbot: {
    id: 'reviewbot',
    name: 'ReviewBot',
    description: 'Asks happy customers for a review after a job completes.',
    capabilities: ['request_review'],
    implemented: false,
  },
}

// Actions that require human approval before InvoiceBot/BookingBot/etc.
// execute them, mirrored from the edge function's risk scoring so the UI
// can explain *why* something is pending without another round trip.
export const RISK_SCORES: Record<string, Record<string, number>> = {
  receptionist: { check_availability: 0 },
  invoicebot: { send_invoice: 0.7, chase_invoice: 0.5 },
  bookingbot: { create_booking: 0.25 },
  quotebot: { send_quote: 0.6 },
}
