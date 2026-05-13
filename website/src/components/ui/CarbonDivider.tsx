import { cn } from '@/lib/utils'

interface CarbonDividerProps {
  className?: string
  accent?: boolean
}

export default function CarbonDivider({ className, accent = false }: CarbonDividerProps) {
  return (
    <div className={cn('relative h-px w-full', className)}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      {accent && (
        <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-brand-cyan/40 to-transparent" />
      )}
    </div>
  )
}
