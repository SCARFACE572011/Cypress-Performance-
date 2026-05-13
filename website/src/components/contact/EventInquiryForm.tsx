'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function EventInquiryForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-10">
        <p className="text-brand-cyan font-heading text-xl font-bold">Inquiry Received</p>
        <p className="text-brand-silver font-body text-sm mt-2">We&apos;ll be in touch about your event inquiry shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Event Name</label>
        <input required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="Your event name" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Event Date</label>
          <input required type="date" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body focus:outline-none focus:border-brand-cyan/50 transition-colors" />
        </div>
        <div>
          <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Expected Attendance</label>
          <input required type="number" min="1" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="# of attendees" />
        </div>
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Location / Venue</label>
        <input required className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="City, venue name" />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">How can Cypress help?</label>
        <textarea required rows={4} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors resize-none" placeholder="Sponsorship, product display, demo vehicles, pop-up shop..." />
      </div>
      <div>
        <label className="block text-xs text-brand-silver uppercase tracking-wider font-body mb-2">Contact Email</label>
        <input required type="email" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm font-body placeholder-brand-silver/40 focus:outline-none focus:border-brand-cyan/50 transition-colors" placeholder="organizer@example.com" />
      </div>
      <Button type="submit" variant="primary" className="w-full">Submit Inquiry</Button>
    </form>
  )
}
