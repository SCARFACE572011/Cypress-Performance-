import { notFound } from 'next/navigation'
import { getProductByHandle, products } from '@/data/products'
import ProductGallery from '@/components/product/ProductGallery'
import ProductInfo from '@/components/product/ProductInfo'
import FitmentChecker from '@/components/product/FitmentChecker'
import SpecsTable from '@/components/product/SpecsTable'
import ReviewsSection from '@/components/product/ReviewsSection'
import RelatedProducts from '@/components/product/RelatedProducts'
import CarbonDivider from '@/components/ui/CarbonDivider'
import JsonLd, { buildProductSchema } from '@/components/seo/JsonLd'

export async function generateStaticParams() {
  return products.map((p) => ({ handle: p.handle }))
}

export async function generateMetadata({ params }: { params: { handle: string } }) {
  const product = getProductByHandle(params.handle)
  if (!product) return {}
  return {
    title: `${product.name} | Cypress Performance`,
    description: product.description,
    alternates: {
      canonical: `https://cypressperformance.com/shop/${product.handle}`,
    },
    openGraph: {
      title: `${product.name} | Cypress Performance`,
      description: product.description,
      images: product.images.map((img) => ({ url: img, width: 800, height: 600, alt: product.name })),
    },
  }
}

export default function ProductDetailPage({ params }: { params: { handle: string } }) {
  const product = getProductByHandle(params.handle)
  if (!product) notFound()

  const productSchema = buildProductSchema({
    name: product.name,
    description: product.description,
    price: product.price,
    salePrice: product.salePrice,
    images: product.images,
    brand: product.brand,
    handle: product.handle,
    inStock: product.inStock,
    rating: product.rating,
    reviewCount: product.reviewCount,
  })

  return (
    <div className="min-h-screen bg-brand-black pt-8 pb-24">
      <JsonLd schema={productSchema} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-brand-silver font-body mb-8">
          <a href="/" className="hover:text-white transition-colors">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/shop" className="hover:text-white transition-colors">Shop</a>
          <span aria-hidden="true">/</span>
          <span className="text-white truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Main product layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <ProductGallery images={product.images} name={product.name} />
          <ProductInfo product={product} />
        </div>

        <CarbonDivider className="mb-16" />

        {/* Bottom sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <div className="lg:col-span-2 space-y-12">
            <SpecsTable specs={product.specs} />
            <ReviewsSection product={product} />
          </div>
          <div>
            <FitmentChecker fitment={product.vehicleFitment} />
          </div>
        </div>

        <CarbonDivider className="mb-16" />

        <RelatedProducts product={product} />
      </div>
    </div>
  )
}
