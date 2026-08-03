import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import type { Booking, Invoice } from '../types/db'

export default function Dashboard() {
  const { business } = useAuth()
  const [upcomingBookings, setUpcomingBookings] = useState<Booking[]>([])
  const [unpaidInvoices, setUnpaidInvoices] = useState<Invoice[]>([])

  useEffect(() => {
    if (!business) return

    supabase
      .from('bookings')
      .select('*')
      .eq('business_id', business.id)
      .gte('starts_at', new Date().toISOString())
      .order('starts_at', { ascending: true })
      .limit(5)
      .then(({ data }) => setUpcomingBookings((data as Booking[]) ?? []))

    supabase
      .from('invoices')
      .select('*')
      .eq('business_id', business.id)
      .in('status', ['sent', 'overdue'])
      .order('due_date', { ascending: true })
      .limit(5)
      .then(({ data }) => setUnpaidInvoices((data as Invoice[]) ?? []))
  }, [business])

  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50 mb-1">Dashboard</h1>
      <p className="text-neutral-500 mb-6">
        {business ? `Overview for ${business.name}.` : 'Set up your business to get started.'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-neutral-900 dark:text-neutral-50">Upcoming bookings</h2>
            <Link to="bookings" className="text-sm text-indigo-600">View all</Link>
          </div>
          {upcomingBookings.length === 0 ? (
            <p className="text-sm text-neutral-400">Nothing scheduled yet.</p>
          ) : (
            <ul className="space-y-2">
              {upcomingBookings.map((b) => (
                <li key={b.id} className="text-sm flex justify-between">
                  <span className="text-neutral-700 dark:text-neutral-300">{b.title}</span>
                  <span className="text-neutral-400">{new Date(b.starts_at).toLocaleString()}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-neutral-900 dark:text-neutral-50">Unpaid invoices</h2>
            <Link to="invoices" className="text-sm text-indigo-600">View all</Link>
          </div>
          {unpaidInvoices.length === 0 ? (
            <p className="text-sm text-neutral-400">Nothing outstanding.</p>
          ) : (
            <ul className="space-y-2">
              {unpaidInvoices.map((inv) => (
                <li key={inv.id} className="text-sm flex justify-between">
                  <span className="text-neutral-700 dark:text-neutral-300">#{inv.number}</span>
                  <span className="text-neutral-400">{inv.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
