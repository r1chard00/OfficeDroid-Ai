'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-navy p-4">
      <div className="w-full max-w-md">
        <div className="brass-border rounded-lg p-8 bg-deep-navy">
          <h1 className="text-3xl font-bold text-center mb-2 neon-text">
            OfficeDroid AI
          </h1>
          <p className="text-center text-gray-400 mb-8">
            Sign in to your control panel
          </p>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500 rounded text-red-500 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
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

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-brass hover:bg-bright-brass text-dark-navy font-bold rounded transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center space-y-2">
            <Link
              href="/reset-password"
              className="block text-sm text-electric-blue hover:text-neon-cyan"
            >
              Forgot password?
            </Link>
            <p className="text-sm text-gray-400">
              Don't have an account?{' '}
              <Link href="/signup" className="text-electric-blue hover:text-neon-cyan">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
