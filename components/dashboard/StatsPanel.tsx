'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const STATS = [
  {
    title: 'Quotes Generated',
    value: '127',
    change: '+12%',
    icon: '📋',
    color: 'text-electric-blue',
  },
  {
    title: 'Invoices Created',
    value: '45',
    change: '+8%',
    icon: '💰',
    color: 'text-green-400',
  },
  {
    title: 'Bookings Managed',
    value: '23',
    change: '+15%',
    icon: '📅',
    color: 'text-yellow-400',
  },
  {
    title: 'Reviews Collected',
    value: '18',
    change: '+22%',
    icon: '⭐',
    color: 'text-purple-400',
  },
]

export default function StatsPanel() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {STATS.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-400">
                {stat.title}
              </CardTitle>
              <span className="text-2xl">{stat.icon}</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-green-400 mt-1">{stat.change} from last month</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
