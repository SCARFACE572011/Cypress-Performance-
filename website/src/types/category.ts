import type { ProductCategory } from './product'

export interface Category {
  id: string
  slug: ProductCategory
  name: string
  description: string
  icon: string
  heroImage?: string
  productCount?: number
  isFeatured: boolean
}
