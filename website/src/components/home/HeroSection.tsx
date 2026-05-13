'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Shield, Zap, Package, Truck, Headphones } from 'lucide-react'
import Button from '@/components/ui/Button'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
}

const trustBadges = [
  { icon: Shield, label: 'Premium Fitment' },
  { icon: Zap, label: 'Performance-Tested' },
  { icon: Package, label: 'Curated Parts' },
  { icon: Truck, label: 'Fast Shipping' },
  { icon: Headphones, label: 'Build Support' },
]

const particles = [
  { x: '10%', y: '20%', size: 2, delay: 0, duration: 4 },
  { x: '80%', y: '15%', size: 1.5, delay: 0.8, duration: 5 },
  { x: '65%', y: '60%', size: 2.5, delay: 1.5, duration: 3.5 },
  { x: '90%', y: '45%', size: 1, delay: 0.3, duration: 6 },
  { x: '25%', y: '75%', size: 2, delay: 1.2, duration: 4.5 },
  { x: '50%', y: '30%', size: 1, delay: 2, duration: 5.5 },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-[100svh] flex items-center carbon-texture overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-gradient-radial from-brand-navy/60 via-transparent to-transparent" />

      {/* Cyan glow orbs */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.08, 0.05] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-cyan rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.03, 0.05, 0.03] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-brand-cyan rounded-full blur-3xl pointer-events-none"
      />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-brand-cyan pointer-events-none"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={{ y: [-8, 8, -8], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: p.duration, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
        />
      ))}

      {/* Animated scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/20 to-transparent pointer-events-none"
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear', repeatDelay: 4 }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24">
        <div className="max-w-3xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-brand-cyan" />
              <span className="text-brand-cyan text-xs font-semibold tracking-[0.25em] uppercase font-body">
                Cypress Performance · by Cypress Racing Co.
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6"
            >
              Premium Parts for{' '}
              <span className="gradient-text">Cars Built</span>{' '}
              Different
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="font-body text-lg text-brand-silver leading-relaxed mb-8 max-w-xl"
            >
              Cypress Performance delivers premium aftermarket parts, curated upgrades, and
              motorsport-inspired products for BMW M, Corvette, Lamborghini, McLaren, Porsche,
              AMG, Audi RS, and other elite platforms.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
              <Button href="/shop" size="lg" variant="primary" iconRight={<ArrowRight size={18} />}>
                Shop Performance Parts
              </Button>
              <Button href="/vehicles" size="lg" variant="outline">
                Shop by Vehicle
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.05] border border-white/[0.08] rounded-full"
                >
                  <Icon size={12} className="text-brand-cyan" />
                  <span className="text-xs text-brand-silver font-body">{label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-brand-silver/50 tracking-widest uppercase font-body">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-brand-cyan/50 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
