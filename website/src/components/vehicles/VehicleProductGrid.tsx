import type { Product } from '@/types/product'
import ProductCard from '@/components/shop/ProductCard'
import SectionHeading from '@/components/ui/SectionHeading'

interface VehicleProductGridProps {
  products: Product[]
  vehicleName: string
}

export default function VehicleProductGrid({ products, vehicleName }: VehicleProductGridProps) {
  if (!products.length) {
    return (
      <div className="text-center py-20">
        <p className="text-brand-silver font-body">No products found for {vehicleName}.</p>
        <p className="text-brand-silver/60 font-body text-sm mt-2">
          Check back soon — we&apos;re constantly adding new parts.
        </p>
      </div>
    )
  }

  return (
    <div>
      <SectionHeading
        eyebrow={`${products.length} compatible ${products.length === 1 ? 'part' : 'parts'}`}
        title={`Parts for ${vehicleName}`}
        className="mb-8"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
