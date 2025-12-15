'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/helpers'

const NAV_ITEMS = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: '🏠',
  },
  {
    title: 'Employees',
    href: '/employees',
    icon: '🤖',
    children: [
      { title: 'Trades PA', href: '/employees/trades-pa', icon: '🎯' },
      { title: 'QuoteBot', href: '/employees/quotebot', icon: '📋' },
      { title: 'InvoiceBot', href: '/employees/invoicebot', icon: '💰' },
      { title: 'BookingBot', href: '/employees/bookingbot', icon: '📅' },
      { title: 'ReviewBot', href: '/employees/reviewbot', icon: '⭐' },
      { title: 'ContractBot', href: '/employees/contractbot', icon: '📄' },
    ],
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: '⚙️',
  },
  {
    title: 'Billing',
    href: '/billing',
    icon: '💳',
  },
]

export default function DashboardNav() {
  const pathname = usePathname()

  return (
    <nav className="w-64 border-r border-brass bg-deep-navy min-h-[calc(100vh-4rem)]">
      <div className="p-4 space-y-2">
        {NAV_ITEMS.map((item) => (
          <div key={item.href}>
            <Link
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
                pathname === item.href
                  ? 'bg-brass text-dark-navy font-bold'
                  : 'text-gray-400 hover:text-white hover:bg-dark-navy'
              )}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.title}</span>
            </Link>

            {item.children && (
              <div className="ml-4 mt-2 space-y-1">
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={cn(
                      'flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all',
                      pathname === child.href
                        ? 'bg-brass/20 text-brass font-bold'
                        : 'text-gray-400 hover:text-white hover:bg-dark-navy'
                    )}
                  >
                    <span>{child.icon}</span>
                    <span>{child.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  )
}
