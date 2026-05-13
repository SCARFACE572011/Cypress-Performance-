import { createStorefrontApiClient } from '@shopify/storefront-api-client'
import type { Product } from '@/types/product'
import type { VehicleFitment } from '@/types/product'

// ---------------------------------------------------------------------------
// Shopify Storefront API client
// Only initializes when env vars are present. Falls back to local data when
// running without Shopify credentials (e.g. development without a store).
// ---------------------------------------------------------------------------

function createClient() {
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN
  if (!domain || !token) return null
  return createStorefrontApiClient({
    storeDomain: domain,
    publicAccessToken: token,
    apiVersion: process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION ?? '2024-01',
  })
}

export const shopifyClient = createClient()

// ---------------------------------------------------------------------------
// GraphQL Queries
// ---------------------------------------------------------------------------

const PRODUCT_FRAGMENT = `
  fragment ProductFields on Product {
    id
    handle
    title
    description
    tags
    vendor
    priceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    compareAtPriceRange {
      minVariantPrice { amount currencyCode }
    }
    images(first: 8) {
      edges { node { url altText width height } }
    }
    variants(first: 10) {
      edges {
        node {
          id
          title
          availableForSale
          quantityAvailable
          price { amount currencyCode }
          compareAtPrice { amount currencyCode }
          selectedOptions { name value }
        }
      }
    }
    metafields(identifiers: [
      { namespace: "fitment", key: "vehicles" }
      { namespace: "product", key: "install_difficulty" }
      { namespace: "product", key: "performance_benefit" }
      { namespace: "product", key: "material" }
    ]) {
      namespace key value
    }
    seo { title description }
    featuredImage { url altText }
  }
`

export const GET_PRODUCTS_QUERY = `
  ${PRODUCT_FRAGMENT}
  query GetProducts($first: Int!, $cursor: String) {
    products(first: $first, after: $cursor, sortKey: BEST_SELLING) {
      pageInfo { hasNextPage endCursor }
      edges { node { ...ProductFields } }
    }
  }
`

export const GET_PRODUCT_BY_HANDLE_QUERY = `
  ${PRODUCT_FRAGMENT}
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) { ...ProductFields }
  }
`

// ---------------------------------------------------------------------------
// Cart Mutations
// ---------------------------------------------------------------------------

export const CART_CREATE_MUTATION = `
  mutation CartCreate($lines: [CartLineInput!], $attributes: [AttributeInput!]) {
    cartCreate(input: { lines: $lines, attributes: $attributes }) {
      cart {
        id
        checkoutUrl
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price { amount currencyCode }
                  product { title handle }
                }
              }
            }
          }
        }
        cost {
          subtotalAmount { amount currencyCode }
          totalAmount { amount currencyCode }
        }
      }
      userErrors { field message }
    }
  }
`

export const CART_LINES_ADD_MUTATION = `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant { id title price { amount currencyCode } }
              }
            }
          }
        }
        cost { subtotalAmount { amount currencyCode } }
      }
      userErrors { field message }
    }
  }
`

export const CART_LINES_REMOVE_MUTATION = `
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        id
        checkoutUrl
        lines(first: 50) {
          edges { node { id quantity } }
        }
        cost { subtotalAmount { amount currencyCode } }
      }
      userErrors { field message }
    }
  }
`

export const CART_LINES_UPDATE_MUTATION = `
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        cost { subtotalAmount { amount currencyCode } }
      }
      userErrors { field message }
    }
  }
`

export const GET_CART_QUERY = `
  query GetCart($cartId: ID!) {
    cart(id: $cartId) {
      id
      checkoutUrl
      lines(first: 50) {
        edges {
          node {
            id
            quantity
            merchandise {
              ... on ProductVariant {
                id
                title
                price { amount currencyCode }
                product { title handle featuredImage { url } }
              }
            }
          }
        }
      }
      cost {
        subtotalAmount { amount currencyCode }
        totalAmount { amount currencyCode }
      }
    }
  }
`

// ---------------------------------------------------------------------------
// Type helpers
// ---------------------------------------------------------------------------

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function shopifyProductToLocal(node: any): Product {
  const price = parseFloat(node.priceRange.minVariantPrice.amount)
  const compareAt = node.compareAtPriceRange?.minVariantPrice?.amount
  const salePrice = compareAt && parseFloat(compareAt) > price ? price : undefined

  const fitmentMeta = node.metafields?.find(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (m: any) => m?.namespace === 'fitment' && m?.key === 'vehicles'
  )
  let vehicleFitment: VehicleFitment[] = []
  if (fitmentMeta?.value) {
    try {
      vehicleFitment = JSON.parse(fitmentMeta.value)
    } catch {
      // ignore malformed JSON
    }
  }

  const firstVariant = node.variants?.edges?.[0]?.node

  return {
    id: node.id,
    handle: node.handle,
    name: node.title,
    brand: node.vendor ?? 'Cypress Performance',
    price: salePrice ? parseFloat(compareAt) : price,
    salePrice: salePrice,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    images: node.images?.edges?.map((e: any) => e.node.url) ?? [],
    description: node.description ?? '',
    specs: [],
    category: node.tags?.[0] ?? 'general',
    vehicleFitment,
    material: node.metafields?.find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (m: any) => m?.namespace === 'product' && m?.key === 'material'
    )?.value ?? '',
    installDifficulty: (node.metafields?.find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (m: any) => m?.namespace === 'product' && m?.key === 'install_difficulty'
    )?.value ?? 'bolt-on') as Product['installDifficulty'],
    performanceBenefit: (node.metafields?.find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (m: any) => m?.namespace === 'product' && m?.key === 'performance_benefit'
    )?.value ?? 'aesthetic') as Product['performanceBenefit'],
    inStock: firstVariant?.availableForSale ?? true,
    stockCount: firstVariant?.quantityAvailable ?? undefined,
    isFeatured: node.tags?.includes('featured') ?? false,
    isNew: node.tags?.includes('new') ?? false,
    rating: undefined,
    reviewCount: undefined,
    variantId: firstVariant?.id,
  }
}

// ---------------------------------------------------------------------------
// Public API — falls back to local data when Shopify is not configured
// ---------------------------------------------------------------------------

export async function getProducts(): Promise<Product[]> {
  if (!shopifyClient) {
    const { products } = await import('@/data/products')
    return products
  }

  const { data, errors } = await shopifyClient.request(GET_PRODUCTS_QUERY, {
    variables: { first: 250 },
  })

  if (errors || !data?.products) {
    console.error('Shopify getProducts error:', errors)
    const { products } = await import('@/data/products')
    return products
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return data.products.edges.map((e: any) => shopifyProductToLocal(e.node))
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  if (!shopifyClient) {
    const { getProductByHandle: find } = await import('@/data/products')
    return find(handle) ?? null
  }

  const { data, errors } = await shopifyClient.request(GET_PRODUCT_BY_HANDLE_QUERY, {
    variables: { handle },
  })

  if (errors || !data?.productByHandle) {
    const { getProductByHandle: find } = await import('@/data/products')
    return find(handle) ?? null
  }

  return shopifyProductToLocal(data.productByHandle)
}

export async function getVehicleFitment(productId: string): Promise<VehicleFitment[]> {
  const { products } = await import('@/data/products')
  return products.find((p) => p.id === productId)?.vehicleFitment ?? []
}

export async function createCart(
  variantId?: string,
  quantity = 1
): Promise<{ cartId: string; checkoutUrl: string } | null> {
  if (!shopifyClient) return null

  const lines = variantId ? [{ merchandiseId: variantId, quantity }] : []
  const { data, errors } = await shopifyClient.request(CART_CREATE_MUTATION, {
    variables: { lines },
  })

  if (errors || data?.cartCreate?.userErrors?.length) {
    console.error('Shopify createCart error:', errors ?? data?.cartCreate?.userErrors)
    return null
  }

  return {
    cartId: data.cartCreate.cart.id,
    checkoutUrl: data.cartCreate.cart.checkoutUrl,
  }
}

export async function addToCart(
  cartId: string,
  variantId: string,
  quantity: number
): Promise<string | null> {
  if (!shopifyClient) return null

  const { data, errors } = await shopifyClient.request(CART_LINES_ADD_MUTATION, {
    variables: { cartId, lines: [{ merchandiseId: variantId, quantity }] },
  })

  if (errors) {
    console.error('Shopify addToCart error:', errors)
    return null
  }

  return data?.cartLinesAdd?.cart?.checkoutUrl ?? null
}

export async function removeFromCart(cartId: string, lineId: string): Promise<void> {
  if (!shopifyClient) return

  const { errors } = await shopifyClient.request(CART_LINES_REMOVE_MUTATION, {
    variables: { cartId, lineIds: [lineId] },
  })

  if (errors) console.error('Shopify removeFromCart error:', errors)
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<void> {
  if (!shopifyClient) return

  const { errors } = await shopifyClient.request(CART_LINES_UPDATE_MUTATION, {
    variables: { cartId, lines: [{ id: lineId, quantity }] },
  })

  if (errors) console.error('Shopify updateCartLine error:', errors)
}

export async function getCheckoutUrl(cartId: string): Promise<string> {
  if (!shopifyClient) return '#'

  const { data } = await shopifyClient.request(GET_CART_QUERY, {
    variables: { cartId },
  })

  return data?.cart?.checkoutUrl ?? '#'
}
