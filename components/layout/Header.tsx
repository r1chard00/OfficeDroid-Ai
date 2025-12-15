'use client'

import { User } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

interface HeaderProps {
  user: User
}

export default function Header({ user }: HeaderProps) {
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="border-b border-brass bg-deep-navy">
      <div className="flex h-16 items-center justify-between px-8">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold neon-text">OfficeDroid AI</h1>
          <span className="text-sm text-gray-400">Control Panel</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm font-medium text-white">
              {user.user_metadata?.company_name || 'Your Business'}
            </div>
            <div className="text-xs text-gray-400">{user.email}</div>
          </div>

          <button
            onClick={handleSignOut}
            className="px-4 py-2 text-sm border border-brass text-brass hover:bg-brass hover:text-dark-navy rounded transition-all"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  )
}
