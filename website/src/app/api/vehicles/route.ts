import { NextResponse } from 'next/server'
import { vehicleMakes } from '@/data/vehicles'

export async function GET() {
  // TODO: Shopify — replace with metaobject or metafield query for vehicle fitment data
  return NextResponse.json({ vehicles: vehicleMakes })
}
