import MakeSelector from '@/components/vehicles/MakeSelector'
import SectionHeading from '@/components/ui/SectionHeading'

export const metadata = {
  title: 'Shop by Vehicle | Cypress Performance',
  description: 'Find performance parts specifically engineered for your make and model.',
}

export default function VehiclesPage() {
  return (
    <div className="min-h-screen bg-brand-black pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Vehicle Fitment"
          title="Shop by Make"
          subtitle="Select your vehicle to see parts specifically engineered for your platform."
          className="mb-12"
        />
        <MakeSelector />
      </div>
    </div>
  )
}
