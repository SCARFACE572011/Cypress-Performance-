import { notFound } from 'next/navigation'
import Image from 'next/image'
import { getMakeBySlug, getModelBySlug, vehicleMakes } from '@/data/vehicles'
import { getProductsByMake } from '@/data/products'
import VehicleBreadcrumb from '@/components/vehicles/VehicleBreadcrumb'
import YearTrimSelector from '@/components/vehicles/YearTrimSelector'
import VehicleProductGrid from '@/components/vehicles/VehicleProductGrid'

export async function generateStaticParams() {
  return vehicleMakes.flatMap((make) =>
    make.models.map((model) => ({ make: make.slug, model: model.slug }))
  )
}

export async function generateMetadata({ params }: { params: { make: string; model: string } }) {
  const make = getMakeBySlug(params.make)
  const model = getModelBySlug(params.make, params.model)
  if (!make || !model) return {}
  return {
    title: `${make.name} ${model.name} Parts | Cypress Performance`,
    description: model.description ?? `Shop performance parts for ${make.name} ${model.name}.`,
  }
}

export default function ModelPage({ params }: { params: { make: string; model: string } }) {
  const make = getMakeBySlug(params.make)
  if (!make) notFound()

  const model = getModelBySlug(params.make, params.model)
  if (!model) notFound()

  const products = getProductsByMake(make.name)

  return (
    <div className="min-h-screen bg-brand-black pb-24">
      {/* Hero */}
      <div className="relative h-64 lg:h-80">
        {model.heroImage ? (
          <Image src={model.heroImage} alt={`${make.name} ${model.name}`} fill className="object-cover" priority />
        ) : make.heroImage ? (
          <Image src={make.heroImage} alt={make.name} fill className="object-cover" priority />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/30 to-brand-black" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <h1 className="font-heading text-3xl lg:text-4xl font-bold text-white">
            {make.name} {model.name}
          </h1>
          {model.generation && (
            <p className="text-brand-silver font-body mt-1 text-sm">{model.generation}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <VehicleBreadcrumb
          crumbs={[
            { label: 'Home', href: '/' },
            { label: 'Vehicles', href: '/vehicles' },
            { label: make.name, href: `/vehicles/${make.slug}` },
            { label: model.name },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <YearTrimSelector model={model} makeSlug={make.slug} />
          </div>
          <div className="lg:col-span-3">
            <VehicleProductGrid
              products={products}
              vehicleName={`${make.name} ${model.name}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
