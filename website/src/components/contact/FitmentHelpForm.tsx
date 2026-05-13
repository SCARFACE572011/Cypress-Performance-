'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function FitmentHelpForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-10">
        <p className="text-brand-cyan font-heading text-xl font-bold">Request Submitted</p>
        <p className="text-brand-silver font-body text-sm mt-2">Our fitment team will confirm compatibility within 24 hours.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Your Vehicle</label>
        <input required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="e.g. 2020 BMW M4 Competition F82 — stock suspension" />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Part You&apos;re Asking About</label>
        <input required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="Product name or SKU" />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Additional Notes</label>
        <textarea rows={4} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors resize-none" placeholder="Any mods already on the car? Aftermarket exhaust, lowering springs, etc." />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Email</label>
        <input required type="email" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="you@example.com" />
      </div>
      <Button type="submit" variant="primary" className="w-full">Check Fitment</Button>
    </form>
  )
}
