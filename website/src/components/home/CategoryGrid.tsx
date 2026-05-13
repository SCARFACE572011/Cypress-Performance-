'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { categories } from '@/data/categories'
import SectionHeading from '@/components/ui/SectionHeading'
import MotionWrapper from '@/components/ui/MotionWrapper'

const featuredCats = categories.filter((c) => c.isFeatured)
const remainingCats = categories.filter((c) => !c.isFeatured).slice(0, 4)

export default function CategoryGrid() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <MotionWrapper>
        <div className="flex items-end justify-between mb-12">
          <SectionHeading
            eyebrow="Browse by Category"
            title="Shop the Full Collection"
            subtitle="Every category curated for performance, fitment, and quality."
          />
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-2 text-sm text-brand-silver hover:text-brand-cyan transition-colors font-body group shrink-0"
          >
            All Categories
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </MotionWrapper>

      {/* Featured categories — large cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        {featuredCats.map((cat, i) => (
          <MotionWrapper key={cat.id} delay={i * 0.06}>
            <Link href={`/shop?category=${cat.slug}`}>
              <motion.div
                className="relative h-48 md:h-56 rounded-xl overflow-hidden group cursor-pointer"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {cat.heroImage && (
                  <Image
                    src={cat.heroImage}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/30 to-transparent" />
                <div className="absolute inset-0 bg-brand-cyan/0 group-hover:bg-brand-cyan/5 transition-colors duration-300" />

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-heading text-white font-bold text-sm leading-tight">{cat.name}</p>
                  <p className="text-brand-silver text-xs mt-0.5 font-body opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Shop Now →
                  </p>
                </div>

                {/* Cyan accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-cyan/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.div>
            </Link>
          </MotionWrapper>
        ))}
      </div>

      {/* Remaining categories — small chips */}
      <MotionWrapper>
        <div className="flex flex-wrap gap-3 mt-6">
          {remainingCats.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="px-4 py-2 bg-white/[0.04] hover:bg-brand-cyan/10 border border-white/[0.08] hover:border-brand-cyan/30 rounded-full text-sm text-brand-silver hover:text-brand-cyan transition-all font-body"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            href="/shop"
            className="px-4 py-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-full text-sm text-brand-silver hover:text-white transition-all font-body flex items-center gap-1.5"
          >
            View All <ArrowRight size={12} />
          </Link>
        </div>
      </MotionWrapper>
    </section>
  )
}
