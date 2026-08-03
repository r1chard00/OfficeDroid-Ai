export interface NavItem {
  path: string
  label: string
}

// Core modules every business uses, followed by modules that round out
// a competitive offering. Sector-specific modules (field service, salon,
// retail, etc.) get toggled on top of this base in a later phase.
export const navItems: NavItem[] = [
  { path: '', label: 'Dashboard' },
  { path: 'agents', label: 'Agents' },
  { path: 'clients', label: 'Clients' },
  { path: 'bookings', label: 'Bookings' },
  { path: 'invoices', label: 'Invoices' },
  { path: 'estimates', label: 'Estimates' },
  { path: 'expenses', label: 'Expenses' },
  { path: 'documents', label: 'Documents' },
  { path: 'messages', label: 'Messages' },
  { path: 'reports', label: 'Reports' },
  { path: 'team', label: 'Team' },
  { path: 'settings', label: 'Settings' },
]
