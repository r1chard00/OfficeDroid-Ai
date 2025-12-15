'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface ResourceSliderProps {
  label: string
  min?: number
  max?: number
  value: number
  onChange?: (value: number) => void
  unit?: string
}

export default function ResourceSlider({
  label,
  min = 0,
  max = 100,
  value,
  onChange,
  unit = '',
}: ResourceSliderProps) {
  const [localValue, setLocalValue] = useState(value)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value)
    setLocalValue(newValue)
    onChange?.(newValue)
  }

  const percentage = ((localValue - min) / (max - min)) * 100

  return (
    <div className="brass-border rounded-lg p-4 bg-deep-navy">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-brass">{label}</span>
        <span className="text-lg font-bold text-electric-blue">
          {localValue}{unit}
        </span>
      </div>

      <div className="relative">
        {/* Background track */}
        <div className="h-3 bg-dark-brass rounded-full border border-brass/50">
          {/* Progress fill */}
          <motion.div
            className="h-full bg-gradient-to-r from-brass to-bright-brass rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Slider thumb */}
        <input
          type="range"
          min={min}
          max={max}
          value={localValue}
          onChange={handleChange}
          className="absolute top-0 w-full h-3 opacity-0 cursor-pointer"
        />

        {/* Visual thumb */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-electric-blue rounded-full border-2 border-brass shadow-neon-blue pointer-events-none"
          style={{ left: `${percentage}%`, x: '-50%' }}
          whileHover={{ scale: 1.2 }}
        />
      </div>

      {/* Scale markers */}
      <div className="flex justify-between mt-2 text-xs text-gray-500">
        <span>{min}</span>
        <span>{Math.round((min + max) / 2)}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}
