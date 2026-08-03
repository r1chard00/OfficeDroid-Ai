import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import type { Booking, Client, Invoice } from '../types/db'

export default function ClientDetail() {
  const { clientId } = useParams()
  const [client, setClient] = useState<Client | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [invoices, setInvoices] = useState<Invoice[]>([])

  useEffect(() => {
    if (!clientId) return

    supabase.from('clients').select('*').eq('id', clientId).maybeSingle().then(({ data }) => {
      setClient(data as Client | null)
    })

    supabase
      .from('bookings')
      .select('*')
      .eq('client_id', clientId)
      .order('starts_at', { ascending: false })
      .then(({ data }) => setBookings((data as Booking[]) ?? []))

    supabase
      .from('invoices')
      .select('*')
      .eq('client_id', clientId)
      .order('issue_date', { ascending: false })
      .then(({ data }) => setInvoices((data as Invoice[]) ?? []))
  }, [clientId])

  if (!client) {
    return <p className="text-neutral-400">Loading…</p>
  }

  return (
    <div>
      <Link to="../clients" className="text-sm text-indigo-600">← Back to clients</Link>
      <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50 mt-2 mb-1">{client.name}</h1>
      <p className="text-neutral-500 mb-6">{[client.email, client.phone].filter(Boolean).join(' · ') || 'No contact info'}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4">
          <h2 className="font-medium text-neutral-900 dark:text-neutral-50 mb-3">Bookings</h2>
          {bookings.length === 0 ? (
            <p className="text-sm text-neutral-400">No bookings yet.</p>
          ) : (
            <ul className="space-y-2">
              {bookings.map((b) => (
                <li key={b.id} className="text-sm flex justify-between">
                  <span className="text-neutral-700 dark:text-neutral-300">{b.title}</span>
                  <span className="text-neutral-400">{new Date(b.starts_at).toLocaleDateString()}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4">
          <h2 className="font-medium text-neutral-900 dark:text-neutral-50 mb-3">Invoices</h2>
          {invoices.length === 0 ? (
            <p className="text-sm text-neutral-400">No invoices yet.</p>
          ) : (
            <ul className="space-y-2">
              {invoices.map((inv) => (
                <li key={inv.id} className="text-sm flex justify-between">
                  <Link to={`../invoices/${inv.id}`} className="text-indigo-600">#{inv.number}</Link>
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
