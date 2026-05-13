'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function WholesaleForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-10">
        <p className="text-brand-cyan font-heading text-xl font-bold">Application Received</p>
        <p className="text-brand-silver font-body text-sm mt-2">Our wholesale team will review your application within 3 business days.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Business Name</label>
          <input required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="Your Shop Name" />
        </div>
        <div>
          <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Contact Name</label>
          <input required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="Your Name" />
        </div>
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Business Email</label>
        <input required type="email" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="orders@yourshop.com" />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Business Website</label>
        <input type="url" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="https://yourshop.com" />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Monthly Volume (USD)</label>
        <select required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body focus:outline-none focus:border-brand-cyan/50 transition-colors">
          <option value="" className="bg-brand-black">Estimated monthly orders</option>
          <option value="under-5k" className="bg-brand-black">Under $5,000</option>
          <option value="5k-20k" className="bg-brand-black">$5,000 – $20,000</option>
          <option value="20k-plus" className="bg-brand-black">$20,000+</option>
        </select>
      </div>
      <Button type="submit" variant="primary" className="w-full">Submit Application</Button>
    </form>
  )
}
