'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, ExternalLink, Wrench, ShieldCheck, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import SectionHeading from '@/components/ui/SectionHeading'
import MotionWrapper from '@/components/ui/MotionWrapper'

const installers = [
  {
    id: 'formula-collision-werks',
    name: 'Formula Collision Werks',
    tagline: 'Performance Upgrades & Customization',
    address: '651 Arroyo Ave',
    city: 'San Fernando, CA 91340',
    phone: '(818) 614-3800',
    website: 'https://www.formulacollisionwerks.com/',
    services: ['Performance Parts Installation', 'Custom Fabrication', 'Vehicle Upgrades'],
    certified: true,
  },
]

export default function CertifiedInstallers() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-brand-cyan/[0.03] via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <SectionHeading
            eyebrow="Certified Installation Partners"
            title="Professional Shops We Trust"
            subtitle="Cypress Performance parts deserve expert hands. Our certified installers are vetted for quality, precision, and experience with high-end platforms."
            align="center"
            className="mx-auto mb-16"
          />
        </MotionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {installers.map((shop, i) => (
            <MotionWrapper key={shop.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group relative p-6 bg-white/[0.03] border border-white/[0.08] rounded-2xl hover:border-brand-cyan/30 hover:shadow-cyan-subtle transition-all duration-300"
              >
                {/* Certified badge */}
                {shop.certified && (
                  <div className="flex items-center gap-1.5 mb-5">
                    <ShieldCheck size={14} className="text-brand-cyan" />
                    <span className="text-[11px] font-semibold text-brand-cyan tracking-[0.15em] uppercase font-body">
                      Certified by Cypress Performance
                    </span>
                  </div>
                )}

                {/* Shop name */}
                <h3 className="font-heading text-2xl font-bold text-white mb-1 group-hover:text-brand-cyan transition-colors">
                  {shop.name}
                </h3>
                <p className="text-sm text-brand-silver font-body mb-5">{shop.tagline}</p>

                {/* Services */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {shop.services.map((service) => (
                    <span
                      key={service}
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-brand-cyan/10 border border-brand-cyan/20 rounded-full text-[11px] text-brand-cyan font-body"
                    >
                      <Wrench size={10} />
                      {service}
                    </span>
                  ))}
                </div>

                {/* Contact details */}
                <div className="space-y-3 mb-6">
                  <a
                    href={`tel:${shop.phone.replace(/\D/g, '')}`}
                    className="flex items-center gap-3 text-sm text-brand-silver hover:text-white transition-colors group/link font-body"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover/link:border-brand-cyan/30 transition-colors">
                      <Phone size={14} className="text-brand-cyan" />
                    </div>
                    {shop.phone}
                  </a>

                  <div className="flex items-start gap-3 text-sm text-brand-silver font-body">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={14} className="text-brand-cyan" />
                    </div>
                    <div>
                      <div>{shop.address}</div>
                      <div>{shop.city}</div>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href={shop.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan hover:text-white transition-colors font-body group/cta"
                >
                  Visit Website
                  <ExternalLink size={14} className="group-hover/cta:translate-x-0.5 transition-transform" />
                </a>

                {/* Hover border glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            </MotionWrapper>
          ))}

          {/* "List your shop" prompt card */}
          <MotionWrapper delay={0.15}>
            <div className="flex flex-col items-center justify-center p-6 border border-dashed border-white/[0.12] rounded-2xl hover:border-brand-cyan/20 transition-colors group min-h-[280px]">
              <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center mb-4 group-hover:border-brand-cyan/20 transition-colors">
                <Wrench size={20} className="text-brand-silver" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-white mb-2">Want to be listed?</h3>
              <p className="text-sm text-brand-silver font-body text-center leading-relaxed mb-5">
                We&apos;re always looking for qualified shops to install Cypress Performance parts for our customers.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-silver hover:text-brand-cyan transition-colors font-body group/link"
              >
                Get in Touch
                <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  )
}
