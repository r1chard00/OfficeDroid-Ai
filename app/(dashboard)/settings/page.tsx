'use client'

import { useState } from 'react'

export default function SettingsPage() {
  const [companyName, setCompanyName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // TODO: Implement settings save
    setTimeout(() => {
      setLoading(false)
      alert('Settings saved!')
    }, 1000)
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold neon-text mb-2">Settings</h1>
      <p className="text-gray-400 mb-8">Manage your account and preferences</p>

      <div className="brass-border rounded-lg p-8 bg-deep-navy">
        <form onSubmit={handleSaveSettings} className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-brass mb-4">
              Company Information
            </h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-brass mb-1">
                  Company Name
                </label>
                <input
                  id="companyName"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                  placeholder="Your Trades Ltd"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-brass mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                  placeholder="engineer@example.com"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-brass">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-brass hover:bg-bright-brass text-dark-navy font-bold rounded transition-all duration-200 disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
