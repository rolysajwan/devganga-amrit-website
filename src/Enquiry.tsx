import { FormEvent, useRef, useState } from 'react'

const quantities = ['1 Bottle', '2 Bottles', '5 Bottles', '10 Bottles', 'Bulk Order']
const purposes = ['For Pooja', 'For Home', 'For Gifting', 'For Temple or Ashram', 'For Business or Distribution', 'Other']

export default function Enquiry({ whatsappLink }: { whatsappLink: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')
  const busy = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (['name', 'city', 'state'].some((k) => !data[k].trim())) return setError('Please fill in your name, city and state.')
    if (!/^\d{10}$/.test(data.mobile)) return setError('Please enter a valid 10-digit mobile number (numbers only).')
    busy.current = true
    setError('')
    setState('sending')
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) throw new Error()
      form.reset()
      setState('done')
      ;(window as any).dgaTrack?.('lead', 'Website Enquiry Form')
    } catch {
      setState('idle')
      setError('Your enquiry could not be submitted. Please try again or chat with us on WhatsApp.')
    } finally {
      busy.current = false
    }
  }

  return (
    <section className="enquiry section" id="enquiry">
      <div className="wrap enquiry-box">
        <h2>Bulk Order or Have a Question?</h2>
        <p>Fill this form and our team will call you back.</p>
        <form onSubmit={submit} noValidate data-manual-track>
          <label>Full Name *<input name="name" autoComplete="name" maxLength={100} required /></label>
          <label>Mobile Number *<input name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} required /></label>
          <label>City *<input name="city" autoComplete="address-level2" maxLength={60} required /></label>
          <label>State *<input name="state" autoComplete="address-level1" maxLength={60} required /></label>
          <label>Quantity Required<select name="quantity">{quantities.map((q) => <option key={q}>{q}</option>)}</select></label>
          <label>Purpose<select name="purpose">{purposes.map((p) => <option key={p}>{p}</option>)}</select></label>
          <label className="full">Message (optional)<textarea name="message" rows={3} maxLength={1000} /></label>
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {error && <p className="full enquiry-error" role="alert">{error}</p>}
          {state === 'done' && <p className="full enquiry-ok" role="status">Thank you. Your enquiry has been submitted successfully. We will contact you soon.</p>}
          <button className="full enquiry-submit" disabled={state === 'sending'}>Submit Enquiry</button>
        </form>
        <a className="enquiry-wa" href={whatsappLink} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
      </div>
    </section>
  )
}
