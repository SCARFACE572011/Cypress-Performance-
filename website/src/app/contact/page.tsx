'use client'

import { useState } from 'react'
import { MessageSquare, Wrench, Building2, Calendar, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import GeneralInquiryForm from '@/components/contact/GeneralInquiryForm'
import BuildConsultationForm from '@/components/contact/BuildConsultationForm'
import WholesaleForm from '@/components/contact/WholesaleForm'
import EventInquiryForm from '@/components/contact/EventInquiryForm'
import FitmentHelpForm from '@/components/contact/FitmentHelpForm'

const tabs = [
  { id: 'general', label: 'General', icon: MessageSquare, form: GeneralInquiryForm },
  { id: 'build', label: 'Build Consult', icon: Wrench, form: BuildConsultationForm },
  { id: 'wholesale', label: 'Wholesale', icon: Building2, form: WholesaleForm },
  { id: 'event', label: 'Event Inquiry', icon: Calendar, form: EventInquiryForm },
  { id: 'fitment', label: 'Fitment Help', icon: HelpCircle, form: FitmentHelpForm },
] as const

type TabId = typeof tabs[number]['id']

export default function ContactPage() {
  const [active, setActive] = useState<TabId>('general')

  const ActiveForm = tabs.find((t) => t.id === active)!.form

  return (
    <div className="min-h-screen bg-brand-black pt-8 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-brand-cyan text-xs uppercase tracking-widest font-body mb-3">Contact</p>
          <h1 className="font-heading text-4xl font-bold text-white mb-3">Get in Touch</h1>
          <p className="text-brand-silver font-body">Real people. Real answers. Pick the right form below.</p>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-body border transition-all',
                active === id
                  ? 'bg-brand-cyan text-brand-black border-brand-cyan font-semibold'
                  : 'border-white/10 text-brand-silver hover:border-white/30 hover:text-white'
              )}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {/* Form card */}
        <div className="p-8 bg-white/[0.03] border border-white/[0.06] rounded-2xl">
          <ActiveForm />
        </div>

        {/* Direct contact */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-white/[0.02] border border-white/[0.04] rounded-xl">
            <p className="text-xs text-brand-silver/60 font-body uppercase tracking-wider mb-1">Email</p>
            <p className="text-sm text-white font-body">hello@cypressperf.com</p>
          </div>
          <div className="p-4 bg-white/[0.02] border border-white/[0.04] rounded-xl">
            <p className="text-xs text-brand-silver/60 font-body uppercase tracking-wider mb-1">Response Time</p>
            <p className="text-sm text-white font-body">Within 24 hours</p>
          </div>
          <div className="p-4 bg-white/[0.02] border border-white/[0.04] rounded-xl">
            <p className="text-xs text-brand-silver/60 font-body uppercase tracking-wider mb-1">Instagram</p>
            <p className="text-sm text-white font-body">@cypressracing</p>
          </div>
        </div>
      </div>
    </div>
  )
}
