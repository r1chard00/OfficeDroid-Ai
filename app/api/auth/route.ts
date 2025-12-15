import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  // Auth API endpoint - to be implemented
  return NextResponse.json({ message: 'Auth endpoint' })
}
