import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'
import { EMPLOYEE_PROMPTS } from '@/lib/claude/prompts'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

export async function POST(request: NextRequest) {
  try {
    const { employeeType, input, context } = await request.json()

    if (!employeeType || !input) {
      return NextResponse.json(
        { error: 'Employee type and input are required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get system prompt for the employee type
    const systemPrompt = EMPLOYEE_PROMPTS[employeeType as keyof typeof EMPLOYEE_PROMPTS]

    if (!systemPrompt) {
      return NextResponse.json({ error: 'Invalid employee type' }, { status: 400 })
    }

    // Generate AI response
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: context ? `${context}\n\n${input}` : input,
        },
      ],
    })

    const content = message.content[0].type === 'text' ? message.content[0].text : ''

    // Log usage
    await supabase.from('usage_logs').insert({
      user_id: user.id,
      employee_type: employeeType,
      tokens_used: message.usage.input_tokens + message.usage.output_tokens,
      created_at: new Date().toISOString(),
    })

    return NextResponse.json({
      content,
      usage: message.usage,
    })
  } catch (error) {
    console.error('Error generating AI content:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}
