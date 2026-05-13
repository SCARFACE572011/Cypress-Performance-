'use client'

import { X } from 'lucide-react'
import type { FilterState } from '@/lib/hooks/useFilteredProducts'
import { categories } from '@/data/categories'
import { vehicleMakes } from '@/data/vehicles'
import { cn } from '@/lib/utils'

interface FilterSidebarProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  resultCount: number
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-white/[0.06] pb-5 mb-5">
      <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4 font-body">{title}</h3>
      {children}
    </div>
  )
}

export default function FilterSidebar({ filters, onChange, resultCount }: FilterSidebarProps) {
  const toggleCategory = (slug: string) => {
    const cats = filters.categories.includes(slug as FilterState['categories'][number])
      ? filters.categories.filter((c) => c !== slug)
      : [...filters.categories, slug as FilterState['categories'][number]]
    onChange({ ...filters, categories: cats as FilterState['categories'] })
  }

  const toggleMake = (make: string) => {
    const makes = filters.makes.includes(make)
      ? filters.makes.filter((m) => m !== make)
      : [...filters.makes, make]
    onChange({ ...filters, makes })
  }

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.makes.length > 0 ||
    filters.inStockOnly ||
    filters.isNew ||
    filters.onSale ||
    filters.search

  return (
    <aside className="w-64 shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-heading text-base font-bold text-white">Filters</h2>
          <p className="text-xs text-brand-silver font-body">{resultCount} results</p>
        </div>
        {hasActiveFilters && (
          <button
            onClick={() => onChange({ categories: [], makes: [], priceMin: 0, priceMax: 10000, inStockOnly: false, isNew: false, onSale: false, sortBy: 'featured', search: '' })}
            className="text-xs text-brand-cyan hover:text-cyan-300 font-body flex items-center gap-1"
          >
            <X size={10} /> Clear All
          </button>
        )}
      </div>

      {/* Category */}
      <FilterSection title="Category">
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat.slug)}
                onChange={() => toggleCategory(cat.slug)}
                className="sr-only"
              />
              <div className={cn(
                'w-4 h-4 rounded border flex items-center justify-center transition-all shrink-0',
                filters.categories.includes(cat.slug)
                  ? 'bg-brand-cyan border-brand-cyan'
                  : 'border-white/20 group-hover:border-brand-cyan/50'
              )}>
                {filters.categories.includes(cat.slug) && (
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path d="M1 4L3 6L7 2" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span className={cn(
                'text-xs font-body transition-colors',
                filters.categories.includes(cat.slug) ? 'text-white' : 'text-brand-silver group-hover:text-white'
              )}>
                {cat.name}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Vehicle Make */}
      <FilterSection title="Vehicle Make">
        <div className="space-y-2">
          {vehicleMakes.map((make) => (
            <label key={make.id} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.makes.includes(make.name)}
                onChange={() => toggleMake(make.name)}
                className="sr-only"
              />
              <div className={cn(
                'w-4 h-4 rounded border flex items-center justify-center transition-all shrink-0',
                filters.makes.includes(make.name)
                  ? 'bg-brand-cyan border-brand-cyan'
                  : 'border-white/20 group-hover:border-brand-cyan/50'
              )}>
                {filters.makes.includes(make.name) && (
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path d="M1 4L3 6L7 2" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span className={cn(
                'text-xs font-body transition-colors',
                filters.makes.includes(make.name) ? 'text-white' : 'text-brand-silver group-hover:text-white'
              )}>
                {make.name}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Toggles */}
      <FilterSection title="Availability">
        {[
          { key: 'inStockOnly', label: 'In Stock Only' },
          { key: 'isNew', label: 'New Arrivals' },
          { key: 'onSale', label: 'On Sale' },
        ].map(({ key, label }) => (
          <label key={key} className="flex items-center justify-between cursor-pointer py-1.5 group">
            <span className="text-xs text-brand-silver group-hover:text-white font-body transition-colors">{label}</span>
            <div
              onClick={() => onChange({ ...filters, [key]: !filters[key as keyof FilterState] })}
              className={cn(
                'w-8 h-4 rounded-full transition-all relative cursor-pointer',
                filters[key as keyof FilterState] ? 'bg-brand-cyan' : 'bg-white/10'
              )}
            >
              <div className={cn(
                'absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform',
                filters[key as keyof FilterState] ? 'translate-x-4' : 'translate-x-0.5'
              )} />
            </div>
          </label>
        ))}
      </FilterSection>
    </aside>
  )
}
