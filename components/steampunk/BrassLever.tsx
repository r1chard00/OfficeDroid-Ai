'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface BrassLeverProps {
  label: string
  initialState?: boolean
  onToggle?: (state: boolean) => void
}

export default function BrassLever({
  label,
  initialState = false,
  onToggle
}: BrassLeverProps) {
  const [isActive, setIsActive] = useState(initialState)

  const handleToggle = () => {
    const newState = !isActive
    setIsActive(newState)
    onToggle?.(newState)
  }

  return (
    <div className="brass-border rounded-lg p-4 bg-deep-navy cursor-pointer" onClick={handleToggle}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-brass">{label}</span>

        <div className="relative w-16 h-24">
          {/* Base plate */}
          <div className="absolute bottom-0 w-full h-8 bg-dark-brass rounded border-2 border-brass" />

          {/* Lever */}
          <motion.div
            className="absolute bottom-8 left-1/2 origin-bottom"
            style={{ width: '6px', height: '50px', x: '-50%' }}
            animate={{ rotate: isActive ? -45 : 45 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <div className="w-full h-full bg-brass rounded-full shadow-lg" />
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-electric-blue rounded-full border-2 border-brass" />
          </motion.div>

          {/* Status light */}
          <div className={`absolute top-0 right-0 w-3 h-3 rounded-full ${
            isActive ? 'bg-green-400 animate-pulse' : 'bg-gray-600'
          }`} />
        </div>
      </div>

      <div className="text-xs text-center mt-2 text-gray-400">
        {isActive ? 'ENGAGED' : 'DISENGAGED'}
      </div>
    </div>
  )
}
