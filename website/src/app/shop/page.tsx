'use client'

import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useFilteredProducts, defaultFilters, type FilterState } from '@/lib/hooks/useFilteredProducts'
import FilterSidebar from '@/components/shop/FilterSidebar'
import ProductGrid from '@/components/shop/ProductGrid'
import SortDropdown from '@/components/shop/SortDropdown'
import ActiveFilters from '@/components/shop/ActiveFilters'
import MotionWrapper from '@/components/ui/MotionWrapper'

export default function ShopPage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const filteredProducts = useFilteredProducts(filters)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <MotionWrapper>
        <div className="mb-10">
          <p className="text-brand-cyan text-xs font-semibold tracking-[0.2em] uppercase mb-2 font-body">
            Cypress Performance
          </p>
          <h1 className="font-heading text-4xl font-bold text-white mb-4">Shop All Parts</h1>
          <p className="text-brand-silver font-body">
            Premium performance parts for high-end builds. Curated for fitment, quality, and performance.
          </p>
        </div>
      </MotionWrapper>

      {/* Search + Sort bar */}
      <MotionWrapper delay={0.05}>
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-silver" />
            <input
              type="text"
              placeholder="Search parts, vehicles, brands..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 focus:border-brand-cyan/50 rounded-lg text-sm text-white placeholder:text-brand-silver focus:outline-none font-body transition-colors"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-brand-silver font-body hidden sm:block">Sort by:</span>
            <SortDropdown value={filters.sortBy} onChange={(v) => setFilters({ ...filters, sortBy: v })} />
            {/* Mobile filter toggle */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-xs text-white font-body hover:border-brand-cyan/30 transition-colors"
            >
              <SlidersHorizontal size={14} /> Filters
            </button>
          </div>
        </div>
      </MotionWrapper>

      <div className="flex gap-10">
        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar filters={filters} onChange={setFilters} resultCount={filteredProducts.length} />
        </div>

        {/* Product area */}
        <div className="flex-1 min-w-0">
          <ActiveFilters filters={filters} onChange={setFilters} />
          <ProductGrid products={filteredProducts} />
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-brand-black border-l border-white/[0.08] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-lg font-bold text-white">Filters</h2>
              <button onClick={() => setMobileFiltersOpen(false)} className="text-brand-silver hover:text-white transition-colors">✕</button>
            </div>
            <FilterSidebar filters={filters} onChange={(f) => { setFilters(f); }} resultCount={filteredProducts.length} />
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full mt-6 py-3 bg-brand-cyan text-brand-black font-semibold text-sm rounded-lg font-body"
            >
              View {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
