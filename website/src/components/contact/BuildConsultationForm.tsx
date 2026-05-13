'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function BuildConsultationForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-10">
        <p className="text-brand-cyan font-heading text-xl font-bold">Consultation Requested</p>
        <p className="text-brand-silver font-body text-sm mt-2">Our build specialist will reach out within 48 hours.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Your Vehicle</label>
        <input required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="e.g. 2023 BMW M3 Competition G80" />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Build Goals</label>
        <textarea required rows={4} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors resize-none" placeholder="Street driver? Track weapon? Full aero? Tell us your vision..." />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Estimated Budget</label>
        <select required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body focus:outline-none focus:border-brand-cyan/50 transition-colors">
          <option value="" className="bg-brand-black">Select range</option>
          <option value="under-5k" className="bg-brand-black">Under $5,000</option>
          <option value="5k-15k" className="bg-brand-black">$5,000 – $15,000</option>
          <option value="15k-30k" className="bg-brand-black">$15,000 – $30,000</option>
          <option value="30k-plus" className="bg-brand-black">$30,000+</option>
        </select>
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Email</label>
        <input required type="email" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="you@example.com" />
      </div>
      <Button type="submit" variant="primary" className="w-full">Request Consultation</Button>
    </form>
  )
}
