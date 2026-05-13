'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { VehicleModel } from '@/types/vehicle'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

export default function YearTrimSelector({ model, makeSlug }: { model: VehicleModel; makeSlug: string }) {
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [selectedTrim, setSelectedTrim] = useState<string | null>(null)
  const router = useRouter()

  const availableTrims = selectedYear
    ? model.trims.filter((t) => t.year === selectedYear)
    : []

  const handleFind = () => {
    const params = new URLSearchParams()
    if (selectedYear) params.set('year', String(selectedYear))
    if (selectedTrim) params.set('trim', selectedTrim)
    router.push(`/vehicles/${makeSlug}/${model.slug}?${params.toString()}`)
  }

  return (
    <div className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl space-y-6">
      <h3 className="font-heading text-lg font-bold text-white">Select Year & Trim</h3>

      <div>
        <p className="text-xs text-brand-silver uppercase tracking-wider font-body mb-3">Year</p>
        <div className="flex flex-wrap gap-2">
          {[...model.years].reverse().map((year) => (
            <button
              key={year}
              onClick={() => { setSelectedYear(year); setSelectedTrim(null) }}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-body border transition-all',
                selectedYear === year
                  ? 'bg-brand-cyan text-brand-black border-brand-cyan font-semibold'
                  : 'border-white/10 text-brand-silver hover:border-white/30 hover:text-white'
              )}
            >
              {year}
            </button>
          ))}
        </div>
      </div>

      {availableTrims.length > 0 && (
        <div>
          <p className="text-xs text-brand-silver uppercase tracking-wider font-body mb-3">Trim</p>
          <div className="flex flex-wrap gap-2">
            {availableTrims.map((trim) => (
              <button
                key={trim.id}
                onClick={() => setSelectedTrim(trim.name)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-body border transition-all',
                  selectedTrim === trim.name
                    ? 'bg-brand-cyan text-brand-black border-brand-cyan font-semibold'
                    : 'border-white/10 text-brand-silver hover:border-white/30 hover:text-white'
                )}
              >
                {trim.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <Button
        variant="primary"
        onClick={handleFind}
        disabled={!selectedYear}
        className="w-full"
      >
        Find Compatible Parts
      </Button>
    </div>
  )
}
