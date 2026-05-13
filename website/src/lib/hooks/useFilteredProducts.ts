import { useMemo } from 'react'
import { products } from '@/data/products'
import type { Product, ProductCategory } from '@/types/product'

export interface FilterState {
  categories: ProductCategory[]
  makes: string[]
  priceMin: number
  priceMax: number
  inStockOnly: boolean
  isNew: boolean
  onSale: boolean
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating'
  search: string
}

export const defaultFilters: FilterState = {
  categories: [],
  makes: [],
  priceMin: 0,
  priceMax: 10000,
  inStockOnly: false,
  isNew: false,
  onSale: false,
  sortBy: 'featured',
  search: '',
}

export function useFilteredProducts(filters: FilterState): Product[] {
  return useMemo(() => {
    let result = [...products]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    }

    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category))
    }

    if (filters.makes.length > 0) {
      result = result.filter((p) =>
        p.vehicleFitment.some((f) => filters.makes.includes(f.make))
      )
    }

    result = result.filter(
      (p) => p.price >= filters.priceMin && p.price <= filters.priceMax
    )

    if (filters.inStockOnly) {
      result = result.filter((p) => p.inStock)
    }

    if (filters.isNew) {
      result = result.filter((p) => p.isNew)
    }

    if (filters.onSale) {
      result = result.filter((p) => p.salePrice !== undefined)
    }

    switch (filters.sortBy) {
      case 'featured':
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
        break
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      case 'price-asc':
        result.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price))
        break
      case 'price-desc':
        result.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price))
        break
      case 'rating':
        result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        break
    }

    return result
  }, [filters])
}
