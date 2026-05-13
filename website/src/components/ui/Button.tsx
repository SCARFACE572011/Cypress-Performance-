'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  onClick?: () => void
  href?: string
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  icon?: ReactNode
  iconRight?: ReactNode
  className?: string
  type?: 'button' | 'submit' | 'reset'
  target?: string
}

const variants = {
  primary: 'bg-brand-cyan text-brand-black font-semibold hover:bg-cyan-300 shadow-cyan-subtle',
  secondary: 'bg-white/10 text-white border border-white/20 hover:bg-white/20',
  ghost: 'text-white hover:text-brand-cyan hover:bg-white/5',
  outline: 'bg-transparent text-brand-cyan border border-brand-cyan hover:bg-brand-cyan hover:text-brand-black',
}

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-md gap-1.5',
  md: 'px-6 py-3 text-sm rounded-lg gap-2',
  lg: 'px-8 py-4 text-base rounded-lg gap-2.5',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  href,
  disabled,
  loading,
  fullWidth,
  icon,
  iconRight,
  className,
  type = 'button',
  target,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center font-body transition-all duration-200',
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    (disabled || loading) && 'opacity-50 cursor-not-allowed pointer-events-none',
    className
  )

  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      {loading ? <span className="opacity-70">Loading...</span> : children}
      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </>
  )

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className={fullWidth ? 'w-full' : 'inline-flex'}>
        <Link href={href} className={classes} target={target}>
          {content}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={classes}
    >
      {content}
    </motion.button>
  )
}
