'use client'

import { X } from 'lucide-react'
import type { FilterState } from '@/lib/hooks/useFilteredProducts'
import { categories } from '@/data/categories'

interface ActiveFiltersProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
}

export default function ActiveFilters({ filters, onChange }: ActiveFiltersProps) {
  const chips: { label: string; onRemove: () => void }[] = []

  filters.categories.forEach((slug) => {
    const cat = categories.find((c) => c.slug === slug)
    if (cat) chips.push({ label: cat.name, onRemove: () => onChange({ ...filters, categories: filters.categories.filter((c) => c !== slug) }) })
  })

  filters.makes.forEach((make) => {
    chips.push({ label: make, onRemove: () => onChange({ ...filters, makes: filters.makes.filter((m) => m !== make) }) })
  })

  if (filters.inStockOnly) chips.push({ label: 'In Stock', onRemove: () => onChange({ ...filters, inStockOnly: false }) })
  if (filters.isNew) chips.push({ label: 'New Arrivals', onRemove: () => onChange({ ...filters, isNew: false }) })
  if (filters.onSale) chips.push({ label: 'On Sale', onRemove: () => onChange({ ...filters, onSale: false }) })

  if (chips.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {chips.map((chip) => (
        <button
          key={chip.label}
          onClick={chip.onRemove}
          className="flex items-center gap-1.5 px-3 py-1 bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs rounded-full hover:bg-brand-cyan/20 transition-colors font-body"
        >
          {chip.label}
          <X size={10} />
        </button>
      ))}
    </div>
  )
}
