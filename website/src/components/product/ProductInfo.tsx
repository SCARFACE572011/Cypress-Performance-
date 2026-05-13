'use client'

import { useState } from 'react'
import { ShoppingCart, Wrench, Zap, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Product } from '@/types/product'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/context/CartContext'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'

import { cn } from '@/lib/utils'

const difficultyConfig = {
  'bolt-on': { label: 'Bolt-On Install', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  moderate: { label: 'Moderate Install', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
  professional: { label: 'Professional Install Recommended', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
}

const benefitConfig = {
  aesthetic: { label: 'Visual Upgrade', color: 'text-brand-cyan' },
  mild: { label: 'Mild Performance Gain', color: 'text-sky-400' },
  significant: { label: 'Significant Performance Gain', color: 'text-emerald-400' },
  'track-focused': { label: 'Track-Focused Performance', color: 'text-amber-400' },
}

export default function ProductInfo({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const [qty, setQty] = useState(1)

  const handleAdd = () => {
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const diff = difficultyConfig[product.installDifficulty]
  const benefit = benefitConfig[product.performanceBenefit]
  const price = product.salePrice ?? product.price

  return (
    <div className="space-y-6">
      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        {product.isNew && <Badge variant="new">New Arrival</Badge>}
        {product.salePrice && <Badge variant="sale">Sale</Badge>}
        {product.isFeatured && <Badge variant="featured">Featured</Badge>}
      </div>

      {/* Brand + Name */}
      <div>
        <p className="text-brand-silver text-xs tracking-widest uppercase font-body mb-2">{product.brand}</p>
        <h1 className="font-heading text-3xl font-bold text-white leading-tight">{product.name}</h1>
      </div>

      {/* Rating */}
      {product.rating != null && (
        <StarRating rating={product.rating} reviewCount={product.reviewCount ?? 0} size="md" />
      )}

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="font-heading text-4xl font-bold text-white">{formatPrice(price)}</span>
        {product.salePrice && (
          <span className="text-lg text-brand-silver line-through font-body">{formatPrice(product.price)}</span>
        )}
      </div>

      {/* Performance badges */}
      <div className="flex flex-wrap gap-2">
        <div className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-body', diff.bg, diff.color)}>
          <Wrench size={11} /> {diff.label}
        </div>
        <div className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-body', benefit.color)}>
          <Zap size={11} /> {benefit.label}
        </div>
      </div>

      {/* Description */}
      <p className="text-brand-silver font-body leading-relaxed text-sm">{product.description}</p>

      {/* Fitment list */}
      {product.vehicleFitment.length > 0 && (
        <div className="p-4 bg-white/[0.03] border border-white/[0.06] rounded-xl">
          <p className="text-xs text-brand-silver uppercase tracking-wider font-body mb-3">Vehicle Fitment</p>
          <div className="space-y-1.5">
            {product.vehicleFitment.map((f, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-body">
                <Check size={12} className="text-brand-cyan shrink-0" />
                <span className="text-white">
                  {f.yearStart}–{f.yearEnd} {f.make} {f.model}
                  {f.trim && <span className="text-brand-silver"> ({f.trim})</span>}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add to cart */}
      {product.inStock ? (
        <div className="flex gap-3">
          <div className="flex items-center border border-white/10 rounded-lg overflow-hidden">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2.5 text-brand-silver hover:text-white transition-colors text-sm">−</button>
            <span className="px-3 py-2.5 text-white text-sm font-body min-w-[36px] text-center">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="px-3 py-2.5 text-brand-silver hover:text-white transition-colors text-sm">+</button>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAdd}
            className={cn(
              'flex-1 flex items-center justify-center gap-2.5 py-3 rounded-lg text-sm font-semibold font-body transition-all',
              added
                ? 'bg-emerald-500 text-white'
                : 'bg-brand-cyan text-brand-black hover:bg-cyan-300 shadow-cyan-subtle'
            )}
          >
            {added ? <><Check size={16} /> Added to Cart</> : <><ShoppingCart size={16} /> Add to Cart</>}
          </motion.button>
        </div>
      ) : (
        <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-center">
          <p className="text-brand-silver font-body text-sm">Currently Out of Stock</p>
          <p className="text-xs text-brand-silver/60 font-body mt-1">Join the newsletter to be notified when back in stock.</p>
        </div>
      )}

      {/* Material */}
      {product.material && (
        <div className="flex items-center gap-2 text-xs text-brand-silver font-body">
          <span className="text-white font-medium">Material:</span> {product.material}
        </div>
      )}
    </div>
  )
}
