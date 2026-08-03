import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import type { Client } from '../types/db'

export default function Clients() {
  const { business } = useAuth()
  const [clients, setClients] = useState<Client[]>([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function loadClients() {
    if (!business) return
    const { data } = await supabase
      .from('clients')
      .select('*')
      .eq('business_id', business.id)
      .order('name', { ascending: true })
    setClients((data as Client[]) ?? [])
  }

  useEffect(() => {
    loadClients()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [business])

  async function handleAdd(e: FormEvent) {
    e.preventDefault()
    if (!business) return
    setError(null)
    const { error } = await supabase.from('clients').insert({
      business_id: business.id,
      name,
      email: email || null,
      phone: phone || null,
    })
    if (error) {
      setError(error.message)
      return
    }
    setName('')
    setEmail('')
    setPhone('')
    setShowForm(false)
    loadClients()
  }

  const filtered = clients.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50 mb-1">Clients</h1>
          <p className="text-neutral-500">Everyone you do business with.</p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="rounded-md bg-indigo-600 text-white text-sm font-medium px-3 py-2 hover:bg-indigo-500"
        >
          {showForm ? 'Cancel' : 'Add client'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="mb-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          <input
            required
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm"
          />
          <input
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm"
          />
          {error && <p className="text-sm text-red-600 sm:col-span-3">{error}</p>}
          <button
            type="submit"
            className="sm:col-span-3 rounded-md bg-indigo-600 text-white text-sm font-medium py-2 hover:bg-indigo-500"
          >
            Save client
          </button>
        </form>
      )}

      <input
        placeholder="Search clients…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-sm mb-4 rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm"
      />

      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 divide-y divide-neutral-200 dark:divide-neutral-800">
        {filtered.length === 0 ? (
          <p className="p-6 text-sm text-neutral-400">No clients yet.</p>
        ) : (
          filtered.map((c) => (
            <Link
              key={c.id}
              to={c.id}
              className="flex items-center justify-between px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-800"
            >
              <span className="text-sm font-medium text-neutral-900 dark:text-neutral-50">{c.name}</span>
              <span className="text-sm text-neutral-400">{c.email ?? c.phone ?? ''}</span>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
