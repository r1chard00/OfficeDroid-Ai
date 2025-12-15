'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface PressureGaugeProps {
  value: number // 0-100
  label: string
  maxValue?: number
  unit?: string
}

export default function PressureGauge({
  value,
  label,
  maxValue = 100,
  unit = '%'
}: PressureGaugeProps) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayValue(value)
    }, 100)
    return () => clearTimeout(timer)
  }, [value])

  const rotation = (displayValue / maxValue) * 180 - 90

  return (
    <div className="brass-border rounded-lg p-6 bg-deep-navy">
      <div className="flex flex-col items-center">
        {/* Gauge */}
        <div className="relative w-48 h-24 mb-4">
          {/* Background arc */}
          <svg className="absolute inset-0" viewBox="0 0 200 100">
            <path
              d="M 20 80 A 80 80 0 0 1 180 80"
              fill="none"
              stroke="#6B5A3D"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Foreground arc */}
            <motion.path
              d="M 20 80 A 80 80 0 0 1 180 80"
              fill="none"
              stroke="#DAA520"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="251.2"
              initial={{ strokeDashoffset: 251.2 }}
              animate={{
                strokeDashoffset: 251.2 - (251.2 * displayValue / maxValue)
              }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </svg>

          {/* Needle */}
          <div className="absolute inset-0 flex items-end justify-center">
            <motion.div
              className="origin-bottom"
              style={{ height: '60px', width: '3px' }}
              initial={{ rotate: -90 }}
              animate={{ rotate: rotation }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <div className="w-full h-full bg-electric-blue shadow-neon-blue" />
              <div className="w-4 h-4 bg-brass rounded-full -mt-2 -ml-[5px] border-2 border-dark-navy" />
            </motion.div>
          </div>

          {/* Center pivot */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
            <div className="w-6 h-6 bg-brass rounded-full border-4 border-dark-navy shadow-lg" />
          </div>
        </div>

        {/* Value Display */}
        <div className="text-center mb-2">
          <motion.div
            className="text-4xl font-bold text-electric-blue neon-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {Math.round(displayValue)}{unit}
          </motion.div>
          <div className="text-sm text-brass font-medium mt-1">{label}</div>
        </div>

        {/* Tick marks */}
        <div className="flex justify-between w-full text-xs text-gray-500 px-4">
          <span>0</span>
          <span>{maxValue / 2}</span>
          <span>{maxValue}</span>
        </div>
      </div>
    </div>
  )
}
