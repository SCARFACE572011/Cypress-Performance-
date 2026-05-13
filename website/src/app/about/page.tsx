'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Shield, Zap, Users, Wrench, Trophy, Globe, MapPin, Phone, ExternalLink, ShieldCheck } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import MotionWrapper from '@/components/ui/MotionWrapper'
import CarbonDivider from '@/components/ui/CarbonDivider'

const values = [
  { icon: Shield, title: 'Uncompromising Quality', body: 'Every product is hand-selected for fitment accuracy, material integrity, and performance gain.' },
  { icon: Zap, title: 'Performance First', body: 'We don\'t stock anything we wouldn\'t run on our own builds. Simple as that.' },
  { icon: Users, title: 'Community Driven', body: 'Built by enthusiasts, for enthusiasts. Our team races, wrenches, and shows alongside our customers.' },
  { icon: Wrench, title: 'Fitment Guaranteed', body: 'Every part is matched to specific platforms. No guesswork. Fit confirmed before purchase.' },
  { icon: Trophy, title: 'Track-Tested', body: 'From Willow Springs to Streets of Willow — if it doesn\'t hold up on track, we don\'t sell it.' },
  { icon: Globe, title: 'Global Network', body: 'We source directly from the world\'s top performance manufacturers — no middlemen, no markups.' },
]

function AnimatedStat({ target, suffix = '', prefix = '' }: { target: number | string; suffix?: string; prefix?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const numericTarget = typeof target === 'number' ? target : 0
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { duration: 1400, bounce: 0 })
  const display = useTransform(spring, (v) => `${prefix}${Math.round(v).toLocaleString()}${suffix}`)

  useEffect(() => {
    if (isInView && typeof target === 'number') motionValue.set(numericTarget)
  }, [isInView, motionValue, numericTarget, target])

  if (typeof target === 'string') {
    return (
      <motion.span
        ref={ref}
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {prefix}{target}{suffix}
      </motion.span>
    )
  }

  return <motion.span ref={ref}>{display}</motion.span>
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-black pb-24">
      {/* Hero */}
      <div className="relative h-72 lg:h-96 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?w=1600&q=80"
          alt="Cypress Performance workshop — performance parts installation"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/30 to-brand-black" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-heading text-5xl lg:text-6xl font-bold text-white"
          >
            Our Story
          </motion.h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-24">
        {/* Brand narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <MotionWrapper direction="left">
            <div className="space-y-6">
              <SectionHeading eyebrow="Who We Are" title="Cypress Racing Co." align="left" />
              <p className="text-brand-silver font-body leading-relaxed">
                Cypress Performance was born from a simple frustration: finding premium, fitment-verified performance parts without the dealer markup or the guesswork. We&apos;re a crew of engineers, drivers, and detailers based in Southern California who grew up building platforms — not selling them.
              </p>
              <p className="text-brand-silver font-body leading-relaxed">
                Every product in our catalog has been personally evaluated. If it doesn&apos;t meet our standards for quality, fitment, and real-world performance, it doesn&apos;t make the cut. That&apos;s been our rule from day one — and it won&apos;t change.
              </p>
              <p className="text-brand-silver font-body leading-relaxed">
                Today, Cypress serves enthusiasts across BMW M, Lamborghini, McLaren, Corvette, Porsche, Mercedes-AMG, Audi RS, and Nissan GT-R platforms — with more on the way.
              </p>
            </div>
          </MotionWrapper>
          <MotionWrapper direction="right">
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1612544448445-b8232cff3b6c?w=800&q=80"
                alt="Cypress Racing team in the shop"
                fill
                className="object-cover"
              />
            </div>
          </MotionWrapper>
        </div>

        {/* Stats */}
        <MotionWrapper>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: 1200, suffix: '+', label: 'Products Curated' },
              { value: 8, suffix: '', label: 'Platforms Supported' },
              { value: '4.9★', label: 'Average Rating' },
              { value: '100%', label: 'Fitment Verified' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl text-center"
              >
                <div className="font-heading text-3xl font-bold text-brand-cyan">
                  <AnimatedStat
                    target={typeof stat.value === 'number' ? stat.value : stat.value}
                    suffix={stat.suffix ?? ''}
                  />
                </div>
                <div className="text-sm text-brand-silver font-body mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </MotionWrapper>

        <CarbonDivider accent />

        {/* Values */}
        <div>
          <MotionWrapper>
            <SectionHeading
              eyebrow="Our Values"
              title="The Standard We Hold"
              subtitle="Six principles that guide every product we source, every build we support, every customer we serve."
              className="mb-12"
            />
          </MotionWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, body }, i) => (
              <MotionWrapper key={title} delay={i * 0.08}>
                <div className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:border-white/[0.12] hover:bg-white/[0.05] transition-all group">
                  <Icon size={24} className="text-brand-cyan mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-heading text-lg font-bold text-white mb-2">{title}</h3>
                  <p className="text-sm text-brand-silver font-body leading-relaxed">{body}</p>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>

        <CarbonDivider accent />

        {/* Certified Installation Partners */}
        <div>
          <MotionWrapper>
            <SectionHeading
              eyebrow="Certified Installation Partners"
              title="Shops We Trust to Install Our Parts"
              subtitle="Not every shop is qualified to install high-performance parts on elite platforms. These are the shops we recommend."
              className="mb-12"
            />
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
            <MotionWrapper>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="group p-6 bg-white/[0.03] border border-white/[0.08] rounded-2xl hover:border-brand-cyan/30 hover:shadow-cyan-subtle transition-all"
              >
                <div className="flex items-center gap-1.5 mb-4">
                  <ShieldCheck size={14} className="text-brand-cyan" />
                  <span className="text-[11px] font-semibold text-brand-cyan tracking-[0.15em] uppercase font-body">
                    Certified Installer
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-white mb-1 group-hover:text-brand-cyan transition-colors">
                  Formula Collision Werks
                </h3>
                <p className="text-sm text-brand-silver font-body mb-5">Performance Upgrades & Customization</p>

                <div className="space-y-3 mb-5">
                  <a
                    href="tel:8186143800"
                    className="flex items-center gap-3 text-sm text-brand-silver hover:text-white transition-colors font-body"
                  >
                    <Phone size={14} className="text-brand-cyan shrink-0" />
                    (818) 614-3800
                  </a>
                  <div className="flex items-start gap-3 text-sm text-brand-silver font-body">
                    <MapPin size={14} className="text-brand-cyan shrink-0 mt-0.5" />
                    <span>651 Arroyo Ave, San Fernando, CA 91340</span>
                  </div>
                </div>

                <a
                  href="https://www.formulacollisionwerks.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan hover:text-white transition-colors font-body"
                >
                  Visit Website <ExternalLink size={13} />
                </a>
              </motion.div>
            </MotionWrapper>

            <MotionWrapper delay={0.1}>
              <div className="flex flex-col items-center justify-center p-6 border border-dashed border-white/[0.1] rounded-2xl hover:border-brand-cyan/20 transition-colors min-h-[200px]">
                <p className="text-sm text-brand-silver font-body text-center mb-4">
                  Want your shop listed as a Cypress certified installer?
                </p>
                <Link
                  href="/contact"
                  className="text-sm font-semibold text-brand-cyan hover:text-white transition-colors font-body"
                >
                  Contact Us →
                </Link>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </div>
  )
}
