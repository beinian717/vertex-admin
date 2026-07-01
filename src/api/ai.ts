import { ref } from 'vue'

interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

const DEEPSEEK_API_BASE = 'https://api.deepseek.com'
const runtimeApiKey = ref<string | null>(null)

const getApiKey = (): string => {
  return runtimeApiKey.value || import.meta.env.VITE_DEEPSEEK_API_KEY || ''
}

const setApiKey = (key: string): void => {
  runtimeApiKey.value = key
}

async function chatWithDeepSeek(
  messages: ChatMessage[],
  onMessage: (content: string) => void,
  onError: (error: Error) => void
): Promise<void> {
  const apiKey = getApiKey()
  if (!apiKey) {
    throw new Error('DeepSeek API key is not configured. Please set VITE_DEEPSEEK_API_KEY in .env file.')
  }

  const response = await fetch(`${DEEPSEEK_API_BASE}/v1/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages,
      stream: true,
      temperature: 0.7,
      max_tokens: 4096
    })
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)
    const errorMessage = errorData?.error?.message || `HTTP error! status: ${response.status}`
    onError(new Error(errorMessage))
    return
  }

  const reader = response.body?.getReader()
  if (!reader) {
    onError(new Error('Failed to get response reader'))
    return
  }

  const decoder = new TextDecoder()
  let accumulatedContent = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      const chunk = decoder.decode(value, { stream: true })
      const lines = chunk.split('\n').filter(line => line.trim())

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6)
          if (data === '[DONE]') continue

          try {
            const parsed = JSON.parse(data)
            const delta = parsed.choices?.[0]?.delta?.content
            if (delta) {
              accumulatedContent += delta
              onMessage(accumulatedContent)
            }
          } catch {
          }
        }
      }
    }
  } catch (error) {
    onError(error instanceof Error ? error : new Error('Streaming error'))
  } finally {
    reader.releaseLock()
  }
}

export {
  chatWithDeepSeek,
  setApiKey,
  getApiKey,
  type ChatMessage
}
