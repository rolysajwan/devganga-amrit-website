// Cloudflare Pages Function: POST /api/enquiry. Needs a D1 binding named DB.
const reply = (status, body) => Response.json(body, { status })

export async function onRequestPost({ request, env }) {
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply(403, { error: 'Not allowed.' })
  try {
    const raw = await request.text()
    if (raw.length > 5000) return reply(413, { error: 'Request is too large.' })
    const b = JSON.parse(raw)
    if (b.website) return reply(200, { ok: true }) // honeypot filled in: ignore silently
    const s = (v, n) => String(v ?? '').trim().slice(0, n)
    const name = s(b.name, 100), mobile = s(b.mobile, 15), city = s(b.city, 60), state = s(b.state, 60)
    if (!name || !city || !state || !/^\d{10}$/.test(mobile)) return reply(400, { error: 'Please check the form.' })
    await env.DB.prepare("INSERT INTO leads (id,name,phone,city,state,quantity,purpose,message,source,done,created_at) VALUES (?,?,?,?,?,?,?,?,'Website Enquiry Form',0,datetime('now'))")
      .bind(crypto.randomUUID(), name, mobile, city, state, s(b.quantity, 30), s(b.purpose, 40), s(b.message, 1000)).run()
    return reply(200, { ok: true })
  } catch (e) {
    console.log('enquiry failed', e.message)
    return reply(500, { error: 'Could not save the enquiry.' })
  }
}
