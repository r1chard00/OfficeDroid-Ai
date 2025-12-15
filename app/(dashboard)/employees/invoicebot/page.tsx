'use client'

import { useState } from 'react'

export default function InvoiceBotPage() {
  const [loading, setLoading] = useState(false)
  const [output, setOutput] = useState('')

  const handleGenerate = async () => {
    setLoading(true)
    setOutput('')

    try {
      const response = await fetch('/api/claude/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeType: 'invoicebot',
          input: 'Generate a professional invoice',
        }),
      })

      const data = await response.json()
      setOutput(data.content)
    } catch (error) {
      console.error('Error:', error)
      setOutput('Error generating invoice. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold neon-text mb-2">InvoiceBot</h1>
        <p className="text-gray-400">
          Create professional invoices and track payments automatically
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 brass-border rounded-lg p-6 bg-deep-navy">
          <h2 className="text-xl font-bold text-brass mb-4">Create Invoice</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brass mb-1">
                Client Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                placeholder="ABC Construction Ltd"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-brass mb-1">
                  Invoice Number
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                  placeholder="INV-2024-001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brass mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brass mb-1">
                Line Items
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                placeholder="Labour - 40 hours @ £45/hr&#10;Materials - £500&#10;..."
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3 bg-brass hover:bg-bright-brass text-dark-navy font-bold rounded transition-all duration-200 disabled:opacity-50"
            >
              {loading ? 'Creating Invoice...' : 'Create Invoice'}
            </button>
          </div>

          {output && (
            <div className="mt-6">
              <h3 className="text-lg font-bold text-brass mb-2">Generated Invoice</h3>
              <div className="p-4 bg-dark-navy border border-brass rounded">
                <pre className="whitespace-pre-wrap text-sm text-gray-300">{output}</pre>
              </div>
              <button className="mt-4 px-6 py-2 bg-electric-blue hover:bg-neon-cyan text-dark-navy font-bold rounded">
                Download PDF
              </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">This Month</h3>
            <div className="space-y-4">
              <div>
                <div className="text-2xl font-bold text-electric-blue">£12,450</div>
                <div className="text-sm text-gray-400">Total Invoiced</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400">£8,200</div>
                <div className="text-sm text-gray-400">Paid</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-400">£4,250</div>
                <div className="text-sm text-gray-400">Outstanding</div>
              </div>
            </div>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">Recent Invoices</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">INV-2024-034</span>
                <span className="text-green-400">Paid</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">INV-2024-033</span>
                <span className="text-yellow-400">Pending</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">INV-2024-032</span>
                <span className="text-green-400">Paid</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
