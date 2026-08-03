import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import type { Client, Invoice } from '../types/db'

export default function Invoices() {
  const { business } = useAuth()
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [showForm, setShowForm] = useState(false)
  const [clientId, setClientId] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function loadInvoices() {
    if (!business) return
    const { data } = await supabase
      .from('invoices')
      .select('*')
      .eq('business_id', business.id)
      .order('created_at', { ascending: false })
    setInvoices((data as Invoice[]) ?? [])
  }

  useEffect(() => {
    loadInvoices()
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
    const number = `INV-${Date.now().toString().slice(-6)}`
    const { error } = await supabase.from('invoices').insert({
      business_id: business.id,
      client_id: clientId || null,
      number,
      due_date: dueDate || null,
    })
    if (error) {
      setError(error.message)
      return
    }
    setClientId('')
    setDueDate('')
    setShowForm(false)
    loadInvoices()
  }

  const clientName = (id: string | null) => clients.find((c) => c.id === id)?.name ?? 'No client'

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50 mb-1">Invoices</h1>
          <p className="text-neutral-500">Bill clients and track what's owed.</p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="rounded-md bg-indigo-600 text-white text-sm font-medium px-3 py-2 hover:bg-indigo-500"
        >
          {showForm ? 'Cancel' : 'New invoice'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="mb-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <select
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm"
          >
            <option value="">No client</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm"
          />
          {error && <p className="text-sm text-red-600 sm:col-span-2">{error}</p>}
          <button
            type="submit"
            className="sm:col-span-2 rounded-md bg-indigo-600 text-white text-sm font-medium py-2 hover:bg-indigo-500"
          >
            Create draft invoice
          </button>
        </form>
      )}

      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 divide-y divide-neutral-200 dark:divide-neutral-800">
        {invoices.length === 0 ? (
          <p className="p-6 text-sm text-neutral-400">No invoices yet.</p>
        ) : (
          invoices.map((inv) => (
            <Link
              key={inv.id}
              to={inv.id}
              className="flex items-center justify-between px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-800"
            >
              <div>
                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-50">#{inv.number}</p>
                <p className="text-xs text-neutral-400">{clientName(inv.client_id)}</p>
              </div>
              <span className="text-xs capitalize px-2 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                {inv.status}
              </span>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
