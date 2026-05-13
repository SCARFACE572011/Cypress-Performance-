import type { Product } from '@/types/product'
import StarRating from '@/components/ui/StarRating'
import { CheckCircle2 } from 'lucide-react'

export default function ReviewsSection({ product }: { product: Product }) {
  const reviews = product.reviews ?? []

  return (
    <div>
      <div className="flex items-end justify-between mb-6">
        <h2 className="font-heading text-xl font-bold text-white">Customer Reviews</h2>
        <div className="text-right">
          {product.rating != null && (
            <StarRating rating={product.rating} reviewCount={product.reviewCount ?? 0} size="md" />
          )}
        </div>
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-10 text-brand-silver font-body text-sm">
          No reviews yet. Be the first to review this product.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="p-5 bg-white/[0.03] border border-white/[0.06] rounded-xl">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-white font-body">{review.author}</span>
                    {review.verified && (
                      <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-body">
                        <CheckCircle2 size={10} /> Verified
                      </span>
                    )}
                  </div>
                  {review.vehicle && (
                    <p className="text-xs text-brand-silver/70 font-body">{review.vehicle}</p>
                  )}
                </div>
                <StarRating rating={review.rating} showCount={false} size="sm" />
              </div>
              <p className="text-sm font-semibold text-white font-body mb-2">{review.title}</p>
              <p className="text-sm text-brand-silver font-body leading-relaxed">{review.body}</p>
              <p className="text-xs text-brand-silver/50 font-body mt-3">
                {new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
