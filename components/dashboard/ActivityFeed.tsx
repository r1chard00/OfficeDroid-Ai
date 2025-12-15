'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDateTime } from '@/lib/utils/helpers'

const MOCK_ACTIVITIES = [
  {
    id: '1',
    employee: 'QuoteBot',
    action: 'Generated quote',
    description: 'Kitchen renovation for John Smith',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    icon: '📋',
  },
  {
    id: '2',
    employee: 'InvoiceBot',
    action: 'Created invoice',
    description: 'Invoice #2024-045 for £2,450',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    icon: '💰',
  },
  {
    id: '3',
    employee: 'BookingBot',
    action: 'Scheduled appointment',
    description: 'Site visit on Dec 18, 10:00 AM',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    icon: '📅',
  },
  {
    id: '4',
    employee: 'ReviewBot',
    action: 'Collected review',
    description: '5-star review from Sarah Mitchell',
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    icon: '⭐',
  },
  {
    id: '5',
    employee: 'QuoteBot',
    action: 'Generated quote',
    description: 'Bathroom installation for Emma Wilson',
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    icon: '📋',
  },
]

export default function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {MOCK_ACTIVITIES.map((activity) => (
            <div key={activity.id} className="flex gap-3">
              <div className="text-2xl">{activity.icon}</div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium text-white text-sm">{activity.action}</div>
                    <div className="text-xs text-gray-400">{activity.description}</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {formatDateTime(activity.timestamp)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
