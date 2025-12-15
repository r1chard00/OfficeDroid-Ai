import Anthropic from '@anthropic-ai/sdk'

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

export async function generateContent(
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number = 4096
) {
  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: maxTokens,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: userPrompt,
      },
    ],
  })

  const content = message.content[0].type === 'text' ? message.content[0].text : ''

  return {
    content,
    usage: message.usage,
  }
}
