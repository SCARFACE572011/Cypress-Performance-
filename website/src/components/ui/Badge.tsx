import { cn } from '@/lib/utils'

type BadgeVariant = 'new' | 'sale' | 'verified' | 'featured' | 'category' | 'default' | 'out-of-stock'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  new: 'bg-brand-cyan text-brand-black font-semibold',
  sale: 'bg-red-500 text-white font-semibold',
  verified: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  featured: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
  category: 'bg-white/10 text-brand-silver border border-white/10',
  default: 'bg-white/10 text-white border border-white/10',
  'out-of-stock': 'bg-white/5 text-brand-silver border border-white/10',
}

export default function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 text-xs rounded-full tracking-wide',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
