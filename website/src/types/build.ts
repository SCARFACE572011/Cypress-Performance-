export interface BuildProduct {
  productId: string
  productName: string
  role: string
}

export interface Build {
  id: string
  slug: string
  title: string
  vehicle: string
  make: string
  model: string
  year: number
  owner?: string
  heroImage: string
  gallery: string[]
  excerpt: string
  story: string
  products: BuildProduct[]
  tags: string[]
  publishDate: string
  isFeatured: boolean
  horsepower?: number
  modifications?: string[]
}
