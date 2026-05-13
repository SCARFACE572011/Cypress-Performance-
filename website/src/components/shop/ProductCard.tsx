'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Check } from 'lucide-react'
import { useState } from 'react'
import type { Product } from '@/types/product'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/context/CartContext'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'

interface ProductCardProps {
  product: Product
  variant?: 'default' | 'compact' | 'featured'
  showFitment?: boolean
}

export default function ProductCard({ product, showFitment = true }: ProductCardProps) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const displayPrice = product.salePrice ?? product.price
  const onSale = !!product.salePrice
  const primaryFitment = product.vehicleFitment[0]

  return (
    <Link href={`/shop/${product.handle}`} className="block">
      <motion.div
        className="group backdrop-blur-md bg-white/[0.04] border border-white/[0.08] rounded-xl overflow-hidden h-full flex flex-col"
        whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,229,255,0.12)' }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {/* Image */}
        <div className="relative aspect-video overflow-hidden bg-brand-navy/30 shrink-0">
          {product.images[0] && (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          )}
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && <Badge variant="new">New</Badge>}
            {onSale && <Badge variant="sale">Sale</Badge>}
            {!product.inStock && <Badge variant="out-of-stock">Out of Stock</Badge>}
          </div>
          {/* Quick add overlay */}
          <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/30 transition-colors duration-300" />
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <p className="text-[10px] text-brand-silver uppercase tracking-wider font-body mb-1">{product.brand}</p>
          <h3 className="font-heading text-sm font-semibold text-white leading-snug mb-2 line-clamp-2 flex-1">
            {product.name}
          </h3>

          {showFitment && primaryFitment && (
            <p className="text-[10px] text-brand-silver/70 font-body mb-2 line-clamp-1">
              {primaryFitment.yearStart}–{primaryFitment.yearEnd} {primaryFitment.make} {primaryFitment.model}
              {product.vehicleFitment.length > 1 && ` +${product.vehicleFitment.length - 1} more`}
            </p>
          )}

          {product.rating != null && (
            <StarRating rating={product.rating} reviewCount={product.reviewCount ?? 0} size="sm" className="mb-3" />
          )}

          <div className="flex items-center justify-between gap-2 mt-auto">
            <div>
              <span className="font-heading text-base font-bold text-white">{formatPrice(displayPrice)}</span>
              {onSale && (
                <span className="text-xs text-brand-silver line-through ml-2 font-body">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <motion.button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              whileTap={{ scale: 0.95 }}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold font-body shrink-0 transition-all
                ${added
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : product.inStock
                  ? 'bg-brand-cyan text-brand-black hover:bg-cyan-300'
                  : 'bg-white/5 text-brand-silver cursor-not-allowed'
                }
              `}
            >
              {added ? (
                <><Check size={12} /> Added</>
              ) : (
                <><ShoppingCart size={12} /> {product.inStock ? 'Add' : 'Sold Out'}</>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
