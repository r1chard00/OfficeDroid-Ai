'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      setLoading(false)
      return
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          company_name: companyName,
        },
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSuccess(true)
      setTimeout(() => {
        router.push('/login')
      }, 3000)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-navy p-4">
        <div className="w-full max-w-md">
          <div className="brass-border rounded-lg p-8 bg-deep-navy text-center">
            <div className="text-6xl mb-4">✓</div>
            <h2 className="text-2xl font-bold text-electric-blue mb-4">
              Account Created!
            </h2>
            <p className="text-gray-400">
              Check your email to verify your account. Redirecting to login...
            </p>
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
            Join OfficeDroid AI
          </h1>
          <p className="text-center text-gray-400 mb-8">
            Create your account and get AI employees
          </p>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500 rounded text-red-500 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label htmlFor="companyName" className="block text-sm font-medium text-brass mb-1">
                Company Name
              </label>
              <input
                id="companyName"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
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
                required
                className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                placeholder="engineer@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-brass mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-brass mb-1">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-brass hover:bg-bright-brass text-dark-navy font-bold rounded transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              Already have an account?{' '}
              <Link href="/login" className="text-electric-blue hover:text-neon-cyan">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
