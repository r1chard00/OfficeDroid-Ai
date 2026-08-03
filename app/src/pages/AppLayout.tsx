import { Navigate, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { navItems } from '../nav'

export default function AppLayout() {
  const { session, loading, business, signOut } = useAuth()

  if (loading) {
    return <div className="min-h-svh flex items-center justify-center text-neutral-500">Loading…</div>
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-svh flex bg-neutral-50 dark:bg-neutral-950">
      <aside className="w-56 shrink-0 border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col">
        <div className="px-4 py-4 border-b border-neutral-200 dark:border-neutral-800">
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 truncate">
            {business?.name ?? 'OfficeDroid'}
          </p>
        </div>
        <nav className="flex-1 overflow-y-auto py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === ''}
              className={({ isActive }) =>
                `block px-4 py-2 text-sm rounded-md mx-2 ${
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-medium'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-2 border-t border-neutral-200 dark:border-neutral-800">
          <button
            onClick={() => signOut()}
            className="w-full text-left px-2 py-2 text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            Sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  )
}
