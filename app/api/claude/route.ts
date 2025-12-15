import { NextResponse } from 'next/server'
import { sendClaudeMessage } from '@/lib/claude-api'

export async function POST(request: Request) {
  try {
    const { messages, systemPrompt } = await request.json()

    const response = await sendClaudeMessage(messages, systemPrompt)

    return NextResponse.json({ response })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
