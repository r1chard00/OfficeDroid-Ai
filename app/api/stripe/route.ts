import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export async function POST(request: Request) {
  // Stripe webhook endpoint - to be implemented
  return NextResponse.json({ message: 'Stripe endpoint' })
}
