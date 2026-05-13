import { cn } from '@/lib/utils'

interface TagProps {
  children: React.ReactNode
  className?: string
  active?: boolean
  onClick?: () => void
}

export default function Tag({ children, className, active, onClick }: TagProps) {
  return (
    <span
      onClick={onClick}
      className={cn(
        'inline-flex items-center px-3 py-1 text-xs rounded-full border transition-colors',
        active
          ? 'bg-brand-cyan/20 text-brand-cyan border-brand-cyan/40'
          : 'bg-white/5 text-brand-silver border-white/10',
        onClick && 'cursor-pointer hover:border-brand-cyan/40 hover:text-brand-cyan',
        className
      )}
    >
      {children}
    </span>
  )
}
