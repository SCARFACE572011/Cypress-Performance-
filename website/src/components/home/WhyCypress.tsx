'use client'

import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { CheckCircle2, Wrench, Car, Trophy, Users, Star } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import MotionWrapper from '@/components/ui/MotionWrapper'
import CarbonDivider from '@/components/ui/CarbonDivider'

const trustPoints = [
  { icon: CheckCircle2, title: 'Curated High-End Parts Only', body: 'We only carry parts that meet our standards for fitment, finish, and function. No cheap imports, no generic replacements.' },
  { icon: Car, title: 'Built for Serious Enthusiast Cars', body: 'Every product is selected for elite platforms. BMW M, Lamborghini, McLaren, Porsche, Corvette, AMG, Audi RS, and more.' },
  { icon: Wrench, title: 'Fitment-First Product Selection', body: 'We verify fitment before we carry a part. If it\'s on our site, it fits the application.' },
  { icon: Trophy, title: 'Motorsport-Inspired Brand', body: 'Rooted in Cypress Racing culture. We build and race the same cars we sell parts for.' },
  { icon: Star, title: 'Street, Show, and Track Builds', body: 'Whether you\'re building a weekend track car or a show-stopping daily, we have the parts for your vision.' },
  { icon: Users, title: 'Trusted by the Cypress Community', body: 'Backed by the same drivers, builders, and enthusiasts who follow Cypress Racing Co.' },
]

function AnimatedStat({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { duration: 1500, bounce: 0 })
  const display = useTransform(spring, (v) => `${Math.round(v).toLocaleString()}${suffix}`)

  useEffect(() => {
    if (isInView) motionValue.set(target)
  }, [isInView, motionValue, target])

  return <motion.span ref={ref}>{display}</motion.span>
}

const stats = [
  { label: 'Parts in Catalog', value: 2400, suffix: '+' },
  { label: 'Vehicles Supported', value: 8, suffix: '' },
  { label: 'Average Rating', value: 4.9, suffix: '' },
  { label: 'Builds Completed', value: 150, suffix: '+' },
]

export default function WhyCypress() {
  return (
    <section className="py-24 carbon-texture relative">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <SectionHeading
            eyebrow="Why Cypress Performance"
            title="Built for Cars That Deserve Better Parts"
            subtitle="Every product on Cypress Performance is selected for quality, fitment, style, and performance."
            align="center"
            className="mx-auto mb-16"
          />
        </MotionWrapper>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <MotionWrapper key={stat.label} delay={i * 0.1}>
              <div className="text-center p-6 bg-white/[0.03] border border-white/[0.06] rounded-xl">
                <p className="font-heading text-4xl font-bold text-brand-cyan mb-2">
                  <AnimatedStat target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-brand-silver font-body">{stat.label}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>

        <CarbonDivider className="mb-16" accent />

        {/* Trust points */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPoints.map((point, i) => {
            const Icon = point.icon
            return (
              <MotionWrapper key={point.title} delay={i * 0.08}>
                <div className="flex gap-4 p-6 bg-white/[0.03] border border-white/[0.06] rounded-xl hover:border-brand-cyan/20 transition-colors group">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center group-hover:bg-brand-cyan/20 transition-colors">
                    <Icon size={18} className="text-brand-cyan" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-white mb-1.5">{point.title}</h3>
                    <p className="text-xs text-brand-silver font-body leading-relaxed">{point.body}</p>
                  </div>
                </div>
              </MotionWrapper>
            )
          })}
        </div>
      </div>
    </section>
  )
}
