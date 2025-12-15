import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

export interface ClaudeMessage {
  role: 'user' | 'assistant'
  content: string
}

export async function sendClaudeMessage(
  messages: ClaudeMessage[],
  systemPrompt?: string
) {
  const response = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 4096,
    system: systemPrompt,
    messages: messages,
  })

  return response.content[0].type === 'text' ? response.content[0].text : ''
}

export async function streamClaudeMessage(
  messages: ClaudeMessage[],
  systemPrompt?: string
) {
  const stream = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 4096,
    system: systemPrompt,
    messages: messages,
    stream: true,
  })

  return stream
}

export { anthropic }
