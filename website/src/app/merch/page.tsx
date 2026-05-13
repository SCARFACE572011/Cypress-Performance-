import { getProductsByCategory } from '@/data/products'
import ProductCard from '@/components/shop/ProductCard'
import SectionHeading from '@/components/ui/SectionHeading'

export const metadata = {
  title: 'Merch | Cypress Performance',
  description: 'Represent the brand. Shop Cypress Racing Co. apparel and accessories.',
}

export default function MerchPage() {
  const products = getProductsByCategory('merchandise')

  return (
    <div className="min-h-screen bg-brand-black pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Merchandise"
          title="Wear the Obsession"
          subtitle="Cypress Racing Co. gear for those who live it."
          className="mb-12"
        />

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-brand-silver font-body">New merch dropping soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
