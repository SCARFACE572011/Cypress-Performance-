import type { Product } from '@/types/product'
import { getRelatedProducts } from '@/data/products'
import ProductCard from '@/components/shop/ProductCard'

export default function RelatedProducts({ product }: { product: Product }) {
  const related = getRelatedProducts(product).slice(0, 4)

  if (!related.length) return null

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-white mb-6">You May Also Like</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}
