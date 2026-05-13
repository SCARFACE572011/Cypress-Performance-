import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  reviewCount?: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showCount?: boolean
}

export default function StarRating({ rating, reviewCount, size = 'sm', className, showCount = true }: StarRatingProps) {
  const starSize = { sm: 12, md: 16, lg: 20 }[size]
  const textSize = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' }[size]

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < Math.floor(rating)
          const half = !filled && i < rating
          return (
            <Star
              key={i}
              size={starSize}
              className={cn(
                'shrink-0',
                filled ? 'text-amber-400 fill-amber-400' :
                half ? 'text-amber-400 fill-amber-200' :
                'text-white/20 fill-white/5'
              )}
            />
          )
        })}
      </div>
      {showCount && (
        <span className={cn(textSize, 'text-brand-silver')}>
          {rating.toFixed(1)}
          {reviewCount !== undefined && ` (${reviewCount})`}
        </span>
      )}
    </div>
  )
}
