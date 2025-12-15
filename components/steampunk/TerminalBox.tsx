'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface TerminalBoxProps {
  title: string
  children: ReactNode
  className?: string
}

export default function TerminalBox({ title, children, className = '' }: TerminalBoxProps) {
  return (
    <motion.div
      className={`brass-border rounded-lg bg-deep-navy overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Terminal header */}
      <div className="bg-dark-brass px-4 py-2 flex items-center justify-between border-b border-brass">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="text-sm font-mono text-brass ml-2">{title}</span>
        </div>
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 h-3 bg-electric-blue rounded-full"
              animate={{
                opacity: [0.3, 1, 0.3],
                scaleY: [1, 1.5, 1]
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                delay: i * 0.2
              }}
            />
          ))}
        </div>
      </div>

      {/* Terminal content */}
      <div className="p-4 font-mono text-sm text-green-400 bg-black/30">
        {children}
      </div>
    </motion.div>
  )
}
