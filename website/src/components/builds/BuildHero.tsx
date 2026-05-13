import Image from 'next/image'
import type { Build } from '@/types/build'
import Badge from '@/components/ui/Badge'

export default function BuildHero({ build }: { build: Build }) {
  return (
    <div className="relative h-[60vh] min-h-[480px]">
      <Image src={build.heroImage} alt={build.title} fill className="object-cover" priority />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black/20 via-transparent to-brand-black" />
      <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex flex-wrap gap-2 mb-4">
          {build.tags.map((tag) => (
            <Badge key={tag} variant="category">{tag}</Badge>
          ))}
        </div>
        <h1 className="font-heading text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3">
          {build.title}
        </h1>
        <p className="text-brand-silver font-body text-lg">{build.vehicle}</p>
        {build.owner && (
          <p className="text-brand-silver/60 font-body text-sm mt-1">Build by {build.owner}</p>
        )}
      </div>
    </div>
  )
}
