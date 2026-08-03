import { useEffect, useState, type FormEvent } from 'react'
import { format } from 'date-fns'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import type { Booking, Client } from '../types/db'

export default function Bookings() {
  const { business } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [clientId, setClientId] = useState('')
  const [startsAt, setStartsAt] = useState('')
  const [endsAt, setEndsAt] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function loadBookings() {
    if (!business) return
    const { data } = await supabase
      .from('bookings')
      .select('*')
      .eq('business_id', business.id)
      .order('starts_at', { ascending: true })
    setBookings((data as Booking[]) ?? [])
  }

  useEffect(() => {
    loadBookings()
    if (business) {
      supabase
        .from('clients')
        .select('*')
        .eq('business_id', business.id)
        .order('name', { ascending: true })
        .then(({ data }) => setClients((data as Client[]) ?? []))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [business])

  async function handleAdd(e: FormEvent) {
    e.preventDefault()
    if (!business) return
    setError(null)
    const { error } = await supabase.from('bookings').insert({
      business_id: business.id,
      client_id: clientId || null,
      title,
      starts_at: new Date(startsAt).toISOString(),
      ends_at: new Date(endsAt).toISOString(),
    })
    if (error) {
      setError(error.message)
      return
    }
    setTitle('')
    setClientId('')
    setStartsAt('')
    setEndsAt('')
    setShowForm(false)
    loadBookings()
  }

  const clientName = (id: string | null) => clients.find((c) => c.id === id)?.name ?? 'No client'

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50 mb-1">Bookings</h1>
          <p className="text-neutral-500">Appointments and jobs on the calendar.</p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="rounded-md bg-indigo-600 text-white text-sm font-medium px-3 py-2 hover:bg-indigo-500"
        >
          {showForm ? 'Cancel' : 'New booking'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="mb-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <input
            required
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm sm:col-span-2"
          />
          <select
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm sm:col-span-2"
          >
            <option value="">No client</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <label className="text-sm">
            Starts
            <input
              required
              type="datetime-local"
              value={startsAt}
              onChange={(e) => setStartsAt(e.target.value)}
              className="mt-1 w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm"
            />
          </label>
          <label className="text-sm">
            Ends
            <input
              required
              type="datetime-local"
              value={endsAt}
              onChange={(e) => setEndsAt(e.target.value)}
              className="mt-1 w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm"
            />
          </label>
          {error && <p className="text-sm text-red-600 sm:col-span-2">{error}</p>}
          <button
            type="submit"
            className="sm:col-span-2 rounded-md bg-indigo-600 text-white text-sm font-medium py-2 hover:bg-indigo-500"
          >
            Save booking
          </button>
        </form>
      )}

      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 divide-y divide-neutral-200 dark:divide-neutral-800">
        {bookings.length === 0 ? (
          <p className="p-6 text-sm text-neutral-400">No bookings yet.</p>
        ) : (
          bookings.map((b) => (
            <div key={b.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-50">{b.title}</p>
                <p className="text-xs text-neutral-400">{clientName(b.client_id)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                  {format(new Date(b.starts_at), 'MMM d, yyyy · h:mm a')}
                </p>
                <p className="text-xs text-neutral-400 capitalize">{b.status}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
