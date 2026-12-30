interface D1Result {
  success: boolean
  meta?: { changes?: number }
}
interface D1Statement {
  bind(...values: unknown[]): D1Statement
  run(): Promise<D1Result>
}
interface D1Database {
  prepare(query: string): D1Statement
}
interface Env {
  DB: D1Database
  ASSETS: { fetch(request: Request): Promise<Response> }
}

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

const clean = (value: unknown, max: number) => String(value ?? '').trim().slice(0, max)

async function handleEnquiry(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed.' }, 405)
  }
  const origin = request.headers.get('Origin')
  if (origin && origin !== new URL(request.url).origin) {
    return json({ ok: false, error: 'Not allowed.' }, 403)
  }
  const contentType = request.headers.get('Content-Type') || ''
  if (!contentType.toLowerCase().includes('application/json')) {
    return json({ ok: false, error: 'Content-Type must be application/json.' }, 415)
  }
  try {
    const raw = await request.text()
    if (raw.length > 6000) return json({ ok: false, error: 'Request is too large.' }, 413)
    const body = JSON.parse(raw) as Record<string, unknown>
    // A filled honeypot is silently accepted so bots do not learn the check.
    if (clean(body.website, 200)) return json({ ok: true })
    const name = clean(body.name, 100)
    const mobile = String(body.mobile ?? '').trim()
    const state = clean(body.state, 80)
    const district = clean(body.district, 100)
    const city = clean(body.city, 80)
    const quantity = clean(body.quantity, 30)
    const message = clean(body.message, 1000)
    if (!name) return json({ ok: false, error: 'Name is required.' }, 400)
    if (!/^\d{10}$/.test(mobile)) return json({ ok: false, error: 'Mobile number must contain exactly 10 digits.' }, 400)
    if (!state || !district) return json({ ok: false, error: 'State and district are required.' }, 400)
    if (quantity && !['1 Bottle', '5 Bottles', '10 Bottles', 'Bulk Order'].includes(quantity)) {
      return json({ ok: false, error: 'Invalid quantity.' }, 400)
    }
    if (!env.DB) return json({ ok: false, error: 'Database is unavailable.' }, 503)

    await env.DB.prepare(
      "INSERT INTO leads (id, name, phone, city, state, district, quantity, purpose, message, source, done, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Form', 0, datetime('now'))"
    ).bind(
      crypto.randomUUID(),
      name,
      mobile,
      city || null,
      state,
      district,
      quantity || null,
      '',
      message || null,
    ).run()
    return json({ ok: true })
  } catch (error) {
    console.error('Website enquiry failed', error)
    return json({ ok: false, error: 'Could not save the enquiry.' }, 500)
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/enquiry') return handleEnquiry(request, env)
    if (url.pathname.startsWith('/api/')) return json({ ok: false, error: 'Not found.' }, 404)
    return env.ASSETS.fetch(request)
  },
}
