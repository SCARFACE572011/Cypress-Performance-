import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import type { Build } from '@/types/build'
import Badge from '@/components/ui/Badge'

export default function BuildCard({ build }: { build: Build }) {
  return (
    <Link
      href={`/builds/${build.slug}`}
      className="group relative rounded-2xl overflow-hidden bg-brand-navy/30 border border-white/[0.06] hover:border-brand-cyan/30 transition-all block"
    >
      <div className="relative aspect-[16/9]">
        <Image
          src={build.heroImage}
          alt={build.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/30 to-transparent" />
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {build.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="category">{tag}</Badge>
          ))}
        </div>
        <h3 className="font-heading text-xl font-bold text-white group-hover:text-brand-cyan transition-colors mb-1">
          {build.title}
        </h3>
        <p className="text-sm text-brand-silver font-body mb-1">{build.vehicle}</p>
        <p className="text-sm text-brand-silver/70 font-body leading-relaxed line-clamp-2">{build.excerpt}</p>

        <div className="flex items-center gap-2 mt-4 text-brand-cyan text-sm font-body font-medium">
          View Build <ArrowRight size={14} />
        </div>
      </div>
    </Link>
  )
}
