'use client'

import { useState } from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import MotionWrapper from '@/components/ui/MotionWrapper'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    // TODO: Shopify / Klaviyo — POST to /api/newsletter
    setStatus('submitted')
  }

  return (
    <section className="py-16 bg-brand-navy/40 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-cyan/10 border border-brand-cyan/20 rounded-full mb-6">
              <Mail size={20} className="text-brand-cyan" />
            </div>
            <h2 className="font-heading text-3xl font-bold text-white mb-4">
              Join the List
            </h2>
            <p className="text-brand-silver font-body mb-8">
              Get early access to new parts, limited merch drops, build features, and Cypress Racing events.
            </p>

            {status === 'submitted' ? (
              <div className="flex items-center justify-center gap-2 text-brand-cyan font-body">
                <span className="text-2xl">✓</span>
                <span>You&apos;re in. Watch your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 bg-white/5 border border-white/10 focus:border-brand-cyan/50 rounded-lg px-4 py-3 text-sm text-white placeholder:text-brand-silver focus:outline-none font-body transition-colors"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-cyan text-brand-black font-semibold text-sm rounded-lg hover:bg-cyan-300 transition-colors font-body shrink-0"
                >
                  Join the List <ArrowRight size={15} />
                </button>
              </form>
            )}

            <p className="text-xs text-brand-silver/50 font-body mt-4">
              No spam. Unsubscribe any time. Your privacy matters.
            </p>
          </div>
        </MotionWrapper>
      </div>
    </section>
  )
}
