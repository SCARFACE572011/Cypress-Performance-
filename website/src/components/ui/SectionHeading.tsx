import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  className?: string
  titleClassName?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
  titleClassName,
}: SectionHeadingProps) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  }[align]

  return (
    <div className={cn('max-w-2xl', alignClass, className)}>
      {eyebrow && (
        <p className="text-brand-cyan text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-body">
          {eyebrow}
        </p>
      )}
      <h2 className={cn('font-heading text-3xl md:text-4xl font-bold text-white leading-tight', titleClassName)}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-brand-silver text-base leading-relaxed font-body">
          {subtitle}
        </p>
      )}
    </div>
  )
}
