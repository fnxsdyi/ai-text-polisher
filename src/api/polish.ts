// API配置
const API_URL = 'https://api.deepseek.com/v1/chat/completions'

// DeepSeek API Key
const API_KEY = 'sk-416dcaab0f7244759873b14ea97fc5ec'

// Build-time override from env (dev only)
const _envKey = (import.meta as any).env?.VITE_DEEPSEEK_API_KEY
const _apiKey = _envKey || API_KEY

interface Message {
  role: 'system' | 'user' | 'assistant'
  content: string
}

interface ApiResponse {
  choices: Array<{
    message: {
      content: string
    }
  }>
}

export async function polishText(text: string, systemPrompt: string): Promise<string> {
  const key = _apiKey
  if (!key) {
    throw new Error('API key not configured. Please set VITE_DEEPSEEK_API_KEY environment variable.')
  }

  const messages: Message[] = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: text }
  ]

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages,
        temperature: 0.3,  // 低温度保证稳定性
        max_tokens: 2000
      })
    })

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`)
    }

    const data: ApiResponse = await response.json()
    return data.choices[0]?.message?.content || ''
  } catch (error) {
    console.error('Polish API error:', error)
    throw error
  }
}
