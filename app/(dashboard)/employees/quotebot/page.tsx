'use client'

import { useState } from 'react'

export default function QuoteBotPage() {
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
          employeeType: 'quotebot',
          input: 'Generate a professional quote',
        }),
      })

      const data = await response.json()
      setOutput(data.content)
    } catch (error) {
      console.error('Error:', error)
      setOutput('Error generating quote. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold neon-text mb-2">QuoteBot</h1>
        <p className="text-gray-400">
          Generate professional quotes for your trades business in seconds
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 brass-border rounded-lg p-6 bg-deep-navy">
          <h2 className="text-xl font-bold text-brass mb-4">Generate Quote</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brass mb-1">
                Client Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                placeholder="John Smith"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-brass mb-1">
                Job Description
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                placeholder="Kitchen renovation including new cabinets, worktops, and appliances..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-brass mb-1">
                  Estimated Hours
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                  placeholder="40"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brass mb-1">
                  Hourly Rate (£)
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                  placeholder="45"
                />
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3 bg-brass hover:bg-bright-brass text-dark-navy font-bold rounded transition-all duration-200 disabled:opacity-50"
            >
              {loading ? 'Generating Quote...' : 'Generate Quote'}
            </button>
          </div>

          {output && (
            <div className="mt-6">
              <h3 className="text-lg font-bold text-brass mb-2">Generated Quote</h3>
              <div className="p-4 bg-dark-navy border border-brass rounded">
                <pre className="whitespace-pre-wrap text-sm text-gray-300">{output}</pre>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">Usage This Month</h3>
            <div className="text-center">
              <div className="text-4xl font-bold text-electric-blue mb-2">127</div>
              <div className="text-sm text-gray-400">Quotes Generated</div>
            </div>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">Quick Tips</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• Be specific with job descriptions</li>
              <li>• Include materials in your estimate</li>
              <li>• Add buffer time for contingencies</li>
              <li>• Review before sending to clients</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
