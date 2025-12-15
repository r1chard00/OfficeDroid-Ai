'use client'

import Link from 'next/link'
import { EMPLOYEES } from '@/lib/utils/constants'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function EmployeeGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {EMPLOYEES.map((employee) => (
        <Link key={employee.id} href={`/employees/${employee.id}`}>
          <Card className="hover:shadow-neon-blue transition-all duration-200 cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="text-4xl">{employee.icon}</div>
                <div>
                  <CardTitle className="text-xl">{employee.name}</CardTitle>
                  <CardDescription>{employee.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    employee.status === 'active' ? 'bg-green-400' : 'bg-gray-400'
                  } animate-pulse`} />
                  <span className="text-xs text-gray-400 capitalize">{employee.status}</span>
                </div>
                <span className="text-xs px-2 py-1 bg-brass/20 text-brass rounded capitalize">
                  {employee.tier}
                </span>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
