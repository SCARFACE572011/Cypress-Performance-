'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  onClick?: () => void
}

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export default function GlassCard({ children, className, hover = false, padding = 'md', onClick }: GlassCardProps) {
  const base = cn(
    'backdrop-blur-md bg-white/[0.04] border border-white/[0.08] rounded-xl',
    'shadow-card',
    paddingClasses[padding],
    className
  )

  if (hover) {
    return (
      <motion.div
        className={cn(base, 'cursor-pointer')}
        whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,229,255,0.15)' }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        onClick={onClick}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={base} onClick={onClick}>
      {children}
    </div>
  )
}
