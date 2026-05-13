import { NextResponse } from 'next/server'
import { products } from '@/data/products'

export async function GET() {
  // TODO: Shopify — replace with Storefront API query for all products
  return NextResponse.json({ products })
}
