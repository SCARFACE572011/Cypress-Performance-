export type ProductCategory =
  | 'exhaust-systems'
  | 'carbon-fiber-aero'
  | 'wheels-fitment'
  | 'suspension'
  | 'intake-systems'
  | 'cooling'
  | 'ecu-tuning'
  | 'brake-upgrades'
  | 'lighting'
  | 'interior-accessories'
  | 'track-essentials'
  | 'merchandise'

export type InstallDifficulty = 'bolt-on' | 'moderate' | 'professional'
export type PerformanceBenefit = 'aesthetic' | 'mild' | 'significant' | 'track-focused'

export interface VehicleFitment {
  make: string
  model: string
  yearStart: number
  yearEnd: number
  trim?: string
  notes?: string
}

export interface ProductSpec {
  label: string
  value: string
}

export interface ProductReview {
  id: string
  author: string
  rating: number
  date: string
  title: string
  body: string
  verified: boolean
  vehicle?: string
}

export interface Product {
  id: string
  handle: string
  name: string
  brand: string
  price: number
  salePrice?: number
  category: ProductCategory
  subcategory?: string
  vehicleFitment: VehicleFitment[]
  images: string[]
  description: string
  specs: ProductSpec[]
  material?: string
  weight?: string
  installDifficulty: InstallDifficulty
  performanceBenefit: PerformanceBenefit
  inStock: boolean
  stockCount?: number
  isFeatured: boolean
  isNew: boolean
  rating?: number
  reviewCount?: number
  reviews?: ProductReview[]
  relatedProductIds?: string[]
  variantId?: string // Shopify variant GID for cart mutations
}
