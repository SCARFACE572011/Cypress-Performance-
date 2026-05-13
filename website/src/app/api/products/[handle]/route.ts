import { NextResponse } from 'next/server'
import { getProductByHandle } from '@/data/products'

export async function GET(_req: Request, { params }: { params: { handle: string } }) {
  // TODO: Shopify — replace with Storefront API product query by handle
  const product = getProductByHandle(params.handle)
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ product })
}
