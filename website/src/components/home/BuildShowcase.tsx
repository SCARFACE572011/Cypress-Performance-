import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Zap } from 'lucide-react'
import { getFeaturedBuilds } from '@/data/builds'
import SectionHeading from '@/components/ui/SectionHeading'
import MotionWrapper from '@/components/ui/MotionWrapper'


export default function BuildShowcase() {
  const builds = getFeaturedBuilds().slice(0, 3)

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <div className="flex items-end justify-between mb-12">
            <SectionHeading
              eyebrow="Cypress Builds"
              title="Built by Us. Inspired by You."
              subtitle="Real builds from the Cypress garage and community. Each one tells a story."
            />
            <Link
              href="/builds"
              className="hidden sm:flex items-center gap-2 text-sm text-brand-silver hover:text-brand-cyan transition-colors font-body group shrink-0"
            >
              All Builds
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </MotionWrapper>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {builds.map((build, i) => (
            <MotionWrapper key={build.id} delay={i * 0.1}>
              <Link href={`/builds/${build.slug}`} className="group block">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
                  <Image
                    src={build.heroImage}
                    alt={build.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-brand-black/20 to-transparent" />

                  {/* HP badge */}
                  {build.horsepower && (
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 bg-brand-black/70 backdrop-blur-sm border border-white/10 rounded-full">
                      <Zap size={11} className="text-brand-cyan" />
                      <span className="text-xs text-white font-body font-medium">{build.horsepower} hp</span>
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {build.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 bg-white/10 text-brand-silver rounded-full font-body">{tag}</span>
                      ))}
                    </div>
                    <h3 className="font-heading text-white font-bold text-base leading-tight line-clamp-2">
                      {build.title}
                    </h3>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-brand-silver font-body mb-1">{build.vehicle}</p>
                  <p className="text-sm text-brand-silver/80 font-body leading-relaxed line-clamp-2">{build.excerpt}</p>
                  <div className="flex items-center gap-1.5 mt-3 text-brand-cyan text-sm font-body group-hover:gap-3 transition-all">
                    <span>View Build</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              </Link>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
