import EmployeeGrid from '@/components/dashboard/EmployeeGrid'
import ActivityFeed from '@/components/dashboard/ActivityFeed'
import StatsPanel from '@/components/dashboard/StatsPanel'

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold neon-text mb-2">
          Control Panel
        </h1>
        <p className="text-gray-400">
          Manage your AI employees and monitor their performance
        </p>
      </div>

      <StatsPanel />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-brass mb-4">
            Your AI Employees
          </h2>
          <EmployeeGrid />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-brass mb-4">
            Recent Activity
          </h2>
          <ActivityFeed />
        </div>
      </div>
    </div>
  )
}
