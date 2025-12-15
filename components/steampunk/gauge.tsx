'use client'

import React from 'react'

interface GaugeProps {
  value: number
  max: number
  label: string
}

export function SteampunkGauge({ value, max, label }: GaugeProps) {
  const percentage = (value / max) * 100

  return (
    <div className="relative w-32 h-32">
      <svg className="transform -rotate-90 w-32 h-32">
        <circle
          cx="64"
          cy="64"
          r="56"
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-gray-700"
        />
        <circle
          cx="64"
          cy="64"
          r="56"
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          strokeDasharray={`${percentage * 3.52} 352`}
          className="text-amber-600 transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-xs text-gray-500">{label}</span>
      </div>
    </div>
  )
}
