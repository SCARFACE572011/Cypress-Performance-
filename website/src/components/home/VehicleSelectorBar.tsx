'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronDown, Search } from 'lucide-react'
import { vehicleMakes } from '@/data/vehicles'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

export default function VehicleSelectorBar() {
  const router = useRouter()
  const [make, setMake] = useState('')
  const [model, setModel] = useState('')

  const selectedMake = vehicleMakes.find((m) => m.slug === make)
  const models = selectedMake?.models ?? []

  const handleSearch = () => {
    if (!make) return
    if (model) {
      router.push(`/vehicles/${make}/${model}`)
    } else {
      router.push(`/vehicles/${make}`)
    }
  }

  return (
    <section className="bg-brand-navy/60 border-y border-white/[0.06] backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="shrink-0">
            <p className="text-xs text-brand-silver tracking-wider uppercase font-body mb-0.5">Find Parts for Your Car</p>
            <p className="text-white font-heading text-lg font-semibold">Shop by Vehicle</p>
          </div>

          <div className="flex flex-1 flex-wrap items-center gap-3">
            {/* Make select */}
            <div className="relative">
              <select
                value={make}
                onChange={(e) => { setMake(e.target.value); setModel('') }}
                className={cn(
                  'appearance-none bg-white/5 border border-white/10 hover:border-brand-cyan/30 rounded-lg',
                  'px-4 pr-9 py-2.5 text-sm font-body text-white focus:outline-none focus:border-brand-cyan/50',
                  'transition-colors cursor-pointer min-w-[140px]',
                  !make && 'text-brand-silver'
                )}
              >
                <option value="" className="bg-brand-black text-brand-silver">Select Make</option>
                {vehicleMakes.map((m) => (
                  <option key={m.slug} value={m.slug} className="bg-brand-black text-white">{m.name}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-silver pointer-events-none" />
            </div>

            {/* Model select */}
            <div className="relative">
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                disabled={!make}
                className={cn(
                  'appearance-none bg-white/5 border border-white/10 hover:border-brand-cyan/30 rounded-lg',
                  'px-4 pr-9 py-2.5 text-sm font-body text-white focus:outline-none focus:border-brand-cyan/50',
                  'transition-colors cursor-pointer min-w-[140px]',
                  !model && 'text-brand-silver',
                  !make && 'opacity-40 cursor-not-allowed'
                )}
              >
                <option value="" className="bg-brand-black text-brand-silver">Select Model</option>
                {models.map((m) => (
                  <option key={m.slug} value={m.slug} className="bg-brand-black text-white">{m.name}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-silver pointer-events-none" />
            </div>

            <Button
              onClick={handleSearch}
              disabled={!make}
              variant="primary"
              icon={<Search size={15} />}
            >
              Find Parts
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
