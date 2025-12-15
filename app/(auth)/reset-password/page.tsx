'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const supabase = createClient()

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password/confirm`,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSuccess(true)
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-navy p-4">
        <div className="w-full max-w-md">
          <div className="brass-border rounded-lg p-8 bg-deep-navy text-center">
            <div className="text-6xl mb-4">📧</div>
            <h2 className="text-2xl font-bold text-electric-blue mb-4">
              Check Your Email
            </h2>
            <p className="text-gray-400 mb-6">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            <Link
              href="/login"
              className="inline-block text-electric-blue hover:text-neon-cyan"
            >
              Back to login
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-navy p-4">
      <div className="w-full max-w-md">
        <div className="brass-border rounded-lg p-8 bg-deep-navy">
          <h1 className="text-3xl font-bold text-center mb-2 neon-text">
            Reset Password
          </h1>
          <p className="text-center text-gray-400 mb-8">
            Enter your email to receive a reset link
          </p>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500 rounded text-red-500 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-brass mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                placeholder="engineer@example.com"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-brass hover:bg-bright-brass text-dark-navy font-bold rounded transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="text-sm text-electric-blue hover:text-neon-cyan"
            >
              Back to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
