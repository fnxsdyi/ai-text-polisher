// Cloudflare Worker - API Proxy for AI Text Polisher
// Deploy with: wrangler deploy

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)

    if (url.pathname === '/polish') {
      if (request.method !== 'POST') {
        return new Response('Method not allowed', { status: 405 })
      }

      const API_KEY = env.DEEPSEEK_API_KEY
      if (!API_KEY) {
        return new Response(JSON.stringify({ error: 'API key not configured' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        })
      }

      const { text, systemPrompt } = await request.json()

      const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: text }
          ],
          temperature: 0.3,
          max_tokens: 2000
        })
      })

      const data = await response.json()
      return new Response(JSON.stringify(data), {
        status: response.status,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    return new Response('Not found', { status: 404 })
  }
}
