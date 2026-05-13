'use client'

import { ChevronDown } from 'lucide-react'
import type { FilterState } from '@/lib/hooks/useFilteredProducts'

interface SortDropdownProps {
  value: FilterState['sortBy']
  onChange: (value: FilterState['sortBy']) => void
}

const options: { value: FilterState['sortBy']; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
]

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as FilterState['sortBy'])}
        className="appearance-none bg-white/5 border border-white/10 hover:border-brand-cyan/30 rounded-lg px-3 pr-8 py-2 text-xs text-white font-body focus:outline-none focus:border-brand-cyan/50 cursor-pointer transition-colors"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-brand-black">
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-brand-silver pointer-events-none" />
    </div>
  )
}
