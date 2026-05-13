'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, ChevronDown } from 'lucide-react'
import type { VehicleFitment } from '@/types/product'
import { vehicleMakes } from '@/data/vehicles'
import { cn } from '@/lib/utils'

interface FitmentCheckerProps {
  fitment: VehicleFitment[]
}

export default function FitmentChecker({ fitment }: FitmentCheckerProps) {
  const [make, setMake] = useState('')
  const [model, setModel] = useState('')
  const [year, setYear] = useState('')
  const [checked, setChecked] = useState(false)

  const selectedMake = vehicleMakes.find((m) => m.name === make)
  const selectedModel = selectedMake?.models.find((m) => m.name === model)
  const years = selectedModel?.years ?? []

  const checkFitment = () => {
    if (make && model && year) setChecked(true)
  }

  const fits = checked && fitment.some((f) =>
    f.make.toLowerCase() === make.toLowerCase() &&
    f.model.toLowerCase() === model.toLowerCase() &&
    parseInt(year) >= f.yearStart &&
    parseInt(year) <= f.yearEnd
  )

  const SelectField = ({ value, onChange, disabled, placeholder, children }: {
    value: string; onChange: (v: string) => void; disabled?: boolean; placeholder: string; children: React.ReactNode
  }) => (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={cn(
          'w-full appearance-none bg-white/5 border border-white/10 rounded-lg px-3 pr-8 py-2 text-sm font-body text-white focus:outline-none focus:border-brand-cyan/50 transition-colors cursor-pointer',
          disabled && 'opacity-40 cursor-not-allowed',
          !value && 'text-brand-silver'
        )}
      >
        <option value="" className="bg-brand-black text-brand-silver">{placeholder}</option>
        {children}
      </select>
      <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-brand-silver pointer-events-none" />
    </div>
  )

  return (
    <div className="p-5 bg-white/[0.03] border border-white/[0.06] rounded-xl">
      <h3 className="font-heading text-sm font-semibold text-white mb-4">Make sure this fits your build</h3>

      <div className="grid grid-cols-3 gap-2 mb-3">
        <SelectField value={make} onChange={(v) => { setMake(v); setModel(''); setYear(''); setChecked(false) }} placeholder="Make">
          {vehicleMakes.map((m) => (
            <option key={m.id} value={m.name} className="bg-brand-black text-white">{m.name}</option>
          ))}
        </SelectField>

        <SelectField value={model} onChange={(v) => { setModel(v); setYear(''); setChecked(false) }} disabled={!make} placeholder="Model">
          {selectedMake?.models.map((m) => (
            <option key={m.id} value={m.name} className="bg-brand-black text-white">{m.name}</option>
          ))}
        </SelectField>

        <SelectField value={year} onChange={(v) => { setYear(v); setChecked(false) }} disabled={!model} placeholder="Year">
          {years.map((y) => (
            <option key={y} value={String(y)} className="bg-brand-black text-white">{y}</option>
          ))}
        </SelectField>
      </div>

      <button
        onClick={checkFitment}
        disabled={!make || !model || !year}
        className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-white font-body transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Check Fitment
      </button>

      {checked && (
        <div className={cn(
          'mt-3 flex items-center gap-2.5 p-3 rounded-lg text-sm font-body',
          fits
            ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
            : 'bg-red-500/10 border border-red-500/20 text-red-400'
        )}>
          {fits ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
          {fits ? `Fitment Verified — compatible with your ${year} ${make} ${model}` : `This part does not fit the ${year} ${make} ${model}`}
        </div>
      )}
    </div>
  )
}
