import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const body = await req.json()
  const { email } = body

  if (!email || !email.includes('@')) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
  }

  // TODO: Klaviyo — POST to Klaviyo list subscribe endpoint with API key
  // TODO: Shopify — alternatively use Shopify customer create or Marketing API

  console.log('Newsletter signup:', email)
  return NextResponse.json({ success: true })
}
