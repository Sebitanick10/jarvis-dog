import { NextResponse } from 'next/server'

const MAX_TEXT = 2000
const MAX_NAME = 60

type Payload = {
  text?: unknown
  breed?: unknown
  breedId?: unknown
  dogName?: unknown
  userName?: unknown
  webhookUrl?: unknown
}

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

const PRIVATE_HOST = /^(localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[?::1\]?$|\[?fc|\[?fd|metadata\.)/i

function resolveWebhook(candidate: string) {
  const raw = candidate || process.env.N8N_WEBHOOK_URL || ''
  if (!raw) return null
  try {
    const url = new URL(raw)
    if (url.protocol !== 'https:' || PRIVATE_HOST.test(url.hostname)) return 'invalid'
    return url.toString()
  } catch {
    return 'invalid'
  }
}

function extractReply(data: unknown): string | null {
  if (typeof data === 'string') return data.trim() || null
  if (Array.isArray(data)) return data.length ? extractReply(data[0]) : null
  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>
    for (const key of ['reply', 'output', 'text', 'message', 'response', 'answer']) {
      const value = record[key]
      if (typeof value === 'string' && value.trim()) return value.trim()
      if (value && typeof value === 'object') {
        const nested = extractReply(value)
        if (nested) return nested
      }
    }
  }
  return null
}

export async function POST(request: Request) {
  let body: Payload
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 })
  }

  const text = clean(body.text, MAX_TEXT)
  if (!text) return NextResponse.json({ error: 'El mensaje está vacío' }, { status: 400 })

  const webhook = resolveWebhook(clean(body.webhookUrl, 500))
  if (webhook === null) return NextResponse.json({ configured: false, reply: null })
  if (webhook === 'invalid') {
    return NextResponse.json({ error: 'La URL del webhook debe ser https y pública' }, { status: 400 })
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        breed: clean(body.breed, MAX_NAME),
        breedId: clean(body.breedId, MAX_NAME),
        dogName: clean(body.dogName, MAX_NAME),
        userName: clean(body.userName, MAX_NAME),
        timestamp: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(20000),
      cache: 'no-store',
    })

    if (!res.ok) {
      return NextResponse.json({ error: `n8n respondió ${res.status}` }, { status: 502 })
    }

    const contentType = res.headers.get('content-type') ?? ''
    const data = contentType.includes('application/json') ? await res.json() : await res.text()
    return NextResponse.json({ configured: true, reply: extractReply(data) })
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'TimeoutError'
    return NextResponse.json({ error: timedOut ? 'n8n tardó demasiado' : 'No se pudo contactar a n8n' }, { status: 502 })
  }
}
