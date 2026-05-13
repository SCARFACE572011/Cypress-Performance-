import Link from 'next/link'
import Image from 'next/image'
import { vehicleMakes } from '@/data/vehicles'
import MotionWrapper from '@/components/ui/MotionWrapper'

export default function MakeSelector() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {vehicleMakes.map((make, i) => (
        <MotionWrapper key={make.id} delay={i * 0.06}>
          <Link
            href={`/vehicles/${make.slug}`}
            className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-brand-navy/30 border border-white/[0.06] hover:border-brand-cyan/40 transition-all block"
          >
            {make.heroImage && (
              <Image
                src={make.heroImage}
                alt={make.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="font-heading text-lg font-bold text-white group-hover:text-brand-cyan transition-colors">
                {make.name}
              </h3>
              <p className="text-xs text-brand-silver font-body mt-0.5">
                {make.models.length} {make.models.length === 1 ? 'model' : 'models'}
              </p>
            </div>
          </Link>
        </MotionWrapper>
      ))}
    </div>
  )
}
