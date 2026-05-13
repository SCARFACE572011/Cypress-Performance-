import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import MotionWrapper from '@/components/ui/MotionWrapper'
import Button from '@/components/ui/Button'

export default function BrandStory() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <MotionWrapper direction="right">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80"
                alt="Cypress Racing garage"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-black/60 via-transparent to-brand-cyan/5" />
              {/* Badge overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-flex items-center gap-2 px-3 py-2 bg-brand-black/80 backdrop-blur-sm border border-white/10 rounded-full">
                  <span className="w-2 h-2 bg-brand-cyan rounded-full animate-pulse" />
                  <span className="text-xs text-white font-body">A Division of Cypress Racing Co.</span>
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Copy side */}
          <MotionWrapper direction="left">
            <p className="text-brand-cyan text-xs font-semibold tracking-[0.2em] uppercase mb-4 font-body">Our Story</p>
            <h2 className="font-heading text-4xl font-bold text-white leading-tight mb-6">
              Born from Motorsport.{' '}
              <span className="gradient-text">Built for Builders.</span>
            </h2>
            <div className="space-y-4 text-brand-silver font-body leading-relaxed">
              <p>
                Cypress Performance was created for drivers who want more than basic aftermarket parts.
                Born from the Cypress Racing identity, the brand brings premium performance products,
                curated styling upgrades, and motorsport-inspired culture into one destination for
                high-end automotive builds.
              </p>
              <p>
                Every product we carry is something we would put on our own cars. The same standards
                that drive our track program drive our parts selection — fitment, function, finish,
                and uncompromising quality.
              </p>
              <p>
                Cypress Performance is the parts and lifestyle division of Cypress Racing Co., built
                for high-end automotive enthusiasts who want parts that match the quality of their cars.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <Button href="/about" variant="outline" iconRight={<ArrowRight size={16} />}>
                Learn More
              </Button>
              <Button href="/builds" variant="ghost">
                View Builds
              </Button>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  )
}
