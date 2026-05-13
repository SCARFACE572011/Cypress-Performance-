interface JsonLdProps {
  schema: Record<string, unknown>
}

export default function JsonLd({ schema }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Cypress Performance',
  alternateName: 'Cypress Racing Co.',
  url: 'https://cypressperformance.com',
  logo: 'https://cypressperformance.com/logo.png',
  description: 'Premium performance parts for BMW M, Corvette, Lamborghini, McLaren, Porsche, Mercedes-AMG, Audi RS, and other elite platforms.',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'CA',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    url: 'https://cypressperformance.com/contact',
  },
  sameAs: [
    'https://instagram.com',
    'https://youtube.com',
    'https://tiktok.com',
  ],
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Cypress Performance',
  url: 'https://cypressperformance.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://cypressperformance.com/shop?q={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
}

export function buildProductSchema(product: {
  name: string
  description: string
  price: number
  salePrice?: number
  images: string[]
  brand: string
  handle: string
  inStock: boolean
  rating?: number
  reviewCount?: number
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    url: `https://cypressperformance.com/shop/${product.handle}`,
    offers: {
      '@type': 'Offer',
      price: product.salePrice ?? product.price,
      priceCurrency: 'USD',
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      url: `https://cypressperformance.com/shop/${product.handle}`,
    },
    ...(product.rating && product.reviewCount
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  }
}

export const certifiedInstallerSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'Formula Collision Werks',
  url: 'https://www.formulacollisionwerks.com/',
  telephone: '+18186143800',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '651 Arroyo Ave',
    addressLocality: 'San Fernando',
    addressRegion: 'CA',
    postalCode: '91340',
    addressCountry: 'US',
  },
  description: 'Certified Cypress Performance installer specializing in performance upgrades and customization for high-performance vehicles.',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Performance Installation Services',
  },
}
