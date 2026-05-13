import { notFound } from 'next/navigation'
import Image from 'next/image'
import { getMakeBySlug, vehicleMakes } from '@/data/vehicles'
import ModelSelector from '@/components/vehicles/ModelSelector'
import VehicleBreadcrumb from '@/components/vehicles/VehicleBreadcrumb'

export async function generateStaticParams() {
  return vehicleMakes.map((m) => ({ make: m.slug }))
}

export async function generateMetadata({ params }: { params: { make: string } }) {
  const make = getMakeBySlug(params.make)
  if (!make) return {}
  return {
    title: `${make.name} Performance Parts | Cypress Performance`,
    description: make.description ?? `Shop performance upgrades for ${make.name} vehicles.`,
  }
}

export default function MakePage({ params }: { params: { make: string } }) {
  const make = getMakeBySlug(params.make)
  if (!make) notFound()

  return (
    <div className="min-h-screen bg-brand-black pb-24">
      {/* Hero */}
      <div className="relative h-72 lg:h-96">
        {make.heroImage && (
          <Image src={make.heroImage} alt={make.name} fill className="object-cover" priority />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 to-brand-black" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <h1 className="font-heading text-4xl lg:text-5xl font-bold text-white">{make.name}</h1>
          {make.description && (
            <p className="text-brand-silver font-body mt-2 max-w-2xl">{make.description}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <VehicleBreadcrumb
          crumbs={[
            { label: 'Home', href: '/' },
            { label: 'Vehicles', href: '/vehicles' },
            { label: make.name },
          ]}
        />
        <h2 className="font-heading text-2xl font-bold text-white mb-8">Select Your Model</h2>
        <ModelSelector make={make} />
      </div>
    </div>
  )
}
