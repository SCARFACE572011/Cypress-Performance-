import { NextResponse } from 'next/server'

export async function POST(_req: Request) {
  // TODO: Shopify — create cart via Storefront API cartCreate mutation
  // const body = await req.json()
  // const { checkoutUrl, id } = await createCart(body.items)
  // return NextResponse.json({ checkoutUrl, cartId: id })
  return NextResponse.json({ message: 'Cart API not yet connected to Shopify' }, { status: 501 })
}

export async function PUT(_req: Request) {
  // TODO: Shopify — update cart via cartLinesUpdate mutation
  return NextResponse.json({ message: 'Cart update not yet connected to Shopify' }, { status: 501 })
}
