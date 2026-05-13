'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { getFeaturedProducts } from '@/data/products'
import SectionHeading from '@/components/ui/SectionHeading'
import MotionWrapper from '@/components/ui/MotionWrapper'
import ProductCard from '@/components/shop/ProductCard'

export default function FeaturedProducts() {
  const featured = getFeaturedProducts()

  return (
    <section className="py-24 bg-brand-navy/20 border-y border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <div className="flex items-end justify-between mb-12">
            <SectionHeading
              eyebrow="Featured Parts"
              title="Handpicked for Your Build"
              subtitle="The most popular parts on Cypress Performance right now."
            />
            <Link
              href="/shop"
              className="hidden sm:flex items-center gap-2 text-sm text-brand-silver hover:text-brand-cyan transition-colors font-body group shrink-0"
            >
              Shop All
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </MotionWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, i) => (
            <MotionWrapper key={product.id} delay={i * 0.08}>
              <ProductCard product={product} />
            </MotionWrapper>
          ))}
        </div>

        <MotionWrapper className="mt-10 text-center sm:hidden">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm text-brand-silver hover:text-brand-cyan transition-colors font-body"
          >
            Shop All Parts <ArrowRight size={14} />
          </Link>
        </MotionWrapper>
      </div>
    </section>
  )
}
