'use client'

import { builds } from '@/data/builds'
import BuildCard from '@/components/builds/BuildCard'
import SectionHeading from '@/components/ui/SectionHeading'
import MotionWrapper from '@/components/ui/MotionWrapper'

export default function BuildsPage() {
  return (
    <div className="min-h-screen bg-brand-black pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <SectionHeading
            eyebrow="Build Stories"
            title="Engineered for the Road. Built for the Track."
            subtitle="Real machines, real upgrades. Browse our featured builds and shop the exact parts used."
            className="mb-12"
          />
        </MotionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {builds.map((build, i) => (
            <MotionWrapper key={build.id} delay={i * 0.1} direction="up">
              <BuildCard build={build} />
            </MotionWrapper>
          ))}
        </div>
      </div>
    </div>
  )
}
