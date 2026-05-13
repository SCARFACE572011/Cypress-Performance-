'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function GeneralInquiryForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Shopify/Email — post to /api/contact or Klaviyo
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-10">
        <p className="text-brand-cyan font-heading text-xl font-bold">Message Received</p>
        <p className="text-brand-silver font-body text-sm mt-2">We&apos;ll get back to you within 24 hours.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">First Name</label>
          <input required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="John" />
        </div>
        <div>
          <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Last Name</label>
          <input required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="Doe" />
        </div>
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Email</label>
        <input required type="email" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="john@example.com" />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Subject</label>
        <input required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="How can we help?" />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Message</label>
        <textarea required rows={5} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors resize-none" placeholder="Tell us what you need..." />
      </div>
      <Button type="submit" variant="primary" className="w-full">Send Message</Button>
    </form>
  )
}
