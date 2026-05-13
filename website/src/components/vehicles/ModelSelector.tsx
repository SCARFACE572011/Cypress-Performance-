import Link from 'next/link'
import Image from 'next/image'
import type { VehicleMake } from '@/types/vehicle'
import MotionWrapper from '@/components/ui/MotionWrapper'

export default function ModelSelector({ make }: { make: VehicleMake }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {make.models.map((model, i) => (
        <MotionWrapper key={model.id} delay={i * 0.08}>
          <Link
            href={`/vehicles/${make.slug}/${model.slug}`}
            className="group relative aspect-video rounded-2xl overflow-hidden bg-brand-navy/30 border border-white/[0.06] hover:border-brand-cyan/40 transition-all block"
          >
            {model.heroImage && (
              <Image
                src={model.heroImage}
                alt={`${make.name} ${model.name}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="font-heading text-xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                {model.name}
              </h3>
              {model.generation && (
                <p className="text-xs text-brand-silver font-body mt-0.5">{model.generation}</p>
              )}
              <p className="text-xs text-brand-silver/70 font-body mt-1">
                {model.years[0]}–{model.years[model.years.length - 1]}
              </p>
            </div>
          </Link>
        </MotionWrapper>
      ))}
    </div>
  )
}
