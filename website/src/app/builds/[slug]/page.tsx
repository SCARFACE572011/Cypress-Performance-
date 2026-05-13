import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { builds, getBuildBySlug } from '@/data/builds'
import { products } from '@/data/products'
import BuildHero from '@/components/builds/BuildHero'
import ProductCard from '@/components/shop/ProductCard'
import CarbonDivider from '@/components/ui/CarbonDivider'

export async function generateStaticParams() {
  return builds.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const build = getBuildBySlug(params.slug)
  if (!build) return {}
  return {
    title: `${build.title} | Cypress Performance Builds`,
    description: build.excerpt,
  }
}

export default function BuildDetailPage({ params }: { params: { slug: string } }) {
  const build = getBuildBySlug(params.slug)
  if (!build) notFound()

  const buildProducts = products.filter((p) =>
    build.products.some((bp) => bp.productId === p.id)
  )

  return (
    <div className="min-h-screen bg-brand-black pb-24">
      <BuildHero build={build} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-brand-silver font-body mb-10">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/builds" className="hover:text-white transition-colors">Builds</Link>
          <span>/</span>
          <span className="text-white">{build.title}</span>
        </nav>

        {/* Story */}
        <p className="text-brand-silver font-body leading-relaxed text-base">{build.story}</p>

        {/* Mods */}
        {build.modifications && build.modifications.length > 0 && (
          <div className="mt-10">
            <h2 className="font-heading text-xl font-bold text-white mb-4">Modifications</h2>
            <ul className="space-y-2">
              {build.modifications.map((mod) => (
                <li key={mod} className="flex items-center gap-2 text-sm text-brand-silver font-body">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0" />
                  {mod}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* HP badge */}
        {build.horsepower && (
          <div className="inline-flex items-center gap-2 mt-8 px-4 py-2 bg-brand-cyan/10 border border-brand-cyan/20 rounded-full">
            <span className="text-brand-cyan font-heading font-bold text-xl">{build.horsepower} HP</span>
            <span className="text-brand-silver/70 font-body text-xs">estimated output</span>
          </div>
        )}

        {/* Gallery */}
        {build.gallery && build.gallery.length > 0 && (
          <div className="mt-12">
            <h2 className="font-heading text-2xl font-bold text-white mb-6">Gallery</h2>
            <div className="grid grid-cols-2 gap-3">
              {build.gallery.map((img, i) => (
                <div key={i} className="relative aspect-video rounded-xl overflow-hidden">
                  <Image src={img} alt={`${build.title} gallery ${i + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Shop the Build */}
      {buildProducts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <CarbonDivider className="mb-12" />
          <h2 className="font-heading text-2xl font-bold text-white mb-8">Shop This Build</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {buildProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
