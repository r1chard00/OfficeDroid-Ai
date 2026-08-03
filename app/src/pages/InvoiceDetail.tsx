import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import type { Invoice, InvoiceItem, InvoiceStatus } from '../types/db'

const STATUSES: InvoiceStatus[] = ['draft', 'sent', 'paid', 'overdue', 'void']

function formatCents(cents: number) {
  return (cents / 100).toLocaleString(undefined, { style: 'currency', currency: 'USD' })
}

export default function InvoiceDetail() {
  const { invoiceId } = useParams()
  const { business, session } = useAuth()
  const [invoice, setInvoice] = useState<Invoice | null>(null)
  const [items, setItems] = useState<InvoiceItem[]>([])
  const [description, setDescription] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [unitPrice, setUnitPrice] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [agentBusy, setAgentBusy] = useState(false)
  const [agentMessage, setAgentMessage] = useState<string | null>(null)

  async function loadItems() {
    if (!invoiceId) return
    const { data } = await supabase.from('invoice_items').select('*').eq('invoice_id', invoiceId)
    setItems((data as InvoiceItem[]) ?? [])
  }

  useEffect(() => {
    if (!invoiceId) return
    supabase.from('invoices').select('*').eq('id', invoiceId).maybeSingle().then(({ data }) => {
      setInvoice(data as Invoice | null)
    })
    loadItems()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invoiceId])

  async function handleAddItem(e: FormEvent) {
    e.preventDefault()
    if (!invoiceId) return
    setError(null)
    const { error } = await supabase.from('invoice_items').insert({
      invoice_id: invoiceId,
      description,
      quantity: Number(quantity),
      unit_price_cents: Math.round(Number(unitPrice) * 100),
    })
    if (error) {
      setError(error.message)
      return
    }
    setDescription('')
    setQuantity('1')
    setUnitPrice('')
    loadItems()
  }

  async function updateStatus(status: InvoiceStatus) {
    if (!invoiceId) return
    await supabase.from('invoices').update({ status }).eq('id', invoiceId)
    setInvoice((prev) => (prev ? { ...prev, status } : prev))
  }

  const total = items.reduce((sum, item) => sum + item.quantity * item.unit_price_cents, 0)

  async function requestInvoiceBotAction(actionType: 'send_invoice' | 'chase_invoice') {
    if (!invoiceId || !business) return
    setAgentBusy(true)
    setAgentMessage(null)
    setError(null)
    try {
      const { data, error: invokeError } = await supabase.functions.invoke('execute-agent-action', {
        body: {
          agent_id: 'invoicebot',
          action_type: actionType,
          context: { invoice_id: invoiceId, amount_cents: total },
          business_id: business.id,
        },
        headers: session ? { Authorization: `Bearer ${session.access_token}` } : undefined,
      })
      if (invokeError) throw invokeError
      if (data?.result?.pending_approval) {
        setAgentMessage('InvoiceBot queued this for your approval — check the Agents page.')
      } else if (data?.success) {
        setAgentMessage('InvoiceBot completed the action.')
        if (actionType === 'send_invoice') {
          setInvoice((prev) => (prev ? { ...prev, status: 'sent' } : prev))
        }
      } else {
        setError(data?.error ?? 'InvoiceBot could not complete the action.')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'InvoiceBot request failed.')
    } finally {
      setAgentBusy(false)
    }
  }

  if (!invoice) {
    return <p className="text-neutral-400">Loading…</p>
  }

  return (
    <div>
      <Link to="../invoices" className="text-sm text-indigo-600">← Back to invoices</Link>
      <div className="flex items-center justify-between mt-2 mb-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50">#{invoice.number}</h1>
        <select
          value={invoice.status}
          onChange={(e) => updateStatus(e.target.value as InvoiceStatus)}
          className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm capitalize"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        {invoice.status === 'draft' && (
          <button
            disabled={agentBusy}
            onClick={() => requestInvoiceBotAction('send_invoice')}
            className="text-sm rounded-md bg-indigo-600 text-white px-3 py-2 hover:bg-indigo-500 disabled:opacity-50"
          >
            Send via InvoiceBot
          </button>
        )}
        {(invoice.status === 'sent' || invoice.status === 'overdue') && (
          <button
            disabled={agentBusy}
            onClick={() => requestInvoiceBotAction('chase_invoice')}
            className="text-sm rounded-md border border-neutral-300 dark:border-neutral-700 px-3 py-2 disabled:opacity-50"
          >
            Chase payment via InvoiceBot
          </button>
        )}
        {agentMessage && <span className="text-sm text-emerald-600">{agentMessage}</span>}
      </div>

      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-neutral-400 border-b border-neutral-200 dark:border-neutral-800">
              <th className="pb-2 font-medium">Description</th>
              <th className="pb-2 font-medium text-right">Qty</th>
              <th className="pb-2 font-medium text-right">Unit price</th>
              <th className="pb-2 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-neutral-100 dark:border-neutral-800/60">
                <td className="py-2 text-neutral-700 dark:text-neutral-300">{item.description}</td>
                <td className="py-2 text-right">{item.quantity}</td>
                <td className="py-2 text-right">{formatCents(item.unit_price_cents)}</td>
                <td className="py-2 text-right">{formatCents(item.quantity * item.unit_price_cents)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 && <p className="text-sm text-neutral-400 mt-3">No line items yet.</p>}
        <div className="flex justify-end mt-3 pt-3 border-t border-neutral-200 dark:border-neutral-800">
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
            Total: {formatCents(total)}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleAddItem}
        className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 grid grid-cols-1 sm:grid-cols-4 gap-3"
      >
        <input
          required
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm sm:col-span-2"
        />
        <input
          required
          type="number"
          min="1"
          step="1"
          placeholder="Qty"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm"
        />
        <input
          required
          type="number"
          min="0"
          step="0.01"
          placeholder="Unit price"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
          className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm"
        />
        {error && <p className="text-sm text-red-600 sm:col-span-4">{error}</p>}
        <button
          type="submit"
          className="sm:col-span-4 rounded-md bg-indigo-600 text-white text-sm font-medium py-2 hover:bg-indigo-500"
        >
          Add line item
        </button>
      </form>
    </div>
  )
}
