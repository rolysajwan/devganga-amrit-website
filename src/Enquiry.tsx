import { FormEvent, useRef, useState } from 'react'
import { useI18n } from './i18n/I18nProvider'
import type { MessageKey } from './i18n/messages'

const quantities = ['1 Bottle', '2 Bottles', '5 Bottles', '10 Bottles', 'Bulk Order']
const purposes = ['For Pooja', 'For Home', 'For Gifting', 'For Temple or Ashram', 'For Business or Distribution', 'Other']

export default function Enquiry({ whatsappLink }: { whatsappLink: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState<MessageKey | ''>('')
  const { t } = useI18n()
  const busy = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (['name', 'city', 'state'].some((k) => !data[k].trim())) return setError('enquiry.errRequired')
    if (!/^\d{10}$/.test(data.mobile)) return setError('enquiry.errMobile')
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
      setError('enquiry.errSend')
    } finally {
      busy.current = false
    }
  }

  return (
    <section className="enquiry section" id="enquiry">
      <div className="wrap enquiry-box">
        <h2>{t('enquiry.title')}</h2>
        <p>{t('enquiry.subtitle')}</p>
        <form onSubmit={submit} noValidate data-manual-track>
          <label>{t('enquiry.name')} *<input name="name" autoComplete="name" maxLength={100} required /></label>
          <label>{t('enquiry.mobile')} *<input name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} required /></label>
          <label>{t('enquiry.city')} *<input name="city" autoComplete="address-level2" maxLength={60} required /></label>
          <label>{t('enquiry.state')} *<input name="state" autoComplete="address-level1" maxLength={60} required /></label>
          <label>{t('enquiry.quantity')}<select name="quantity">{quantities.map((q, i) => <option key={q} value={q}>{t(`enquiry.q${i}` as MessageKey)}</option>)}</select></label>
          <label>{t('enquiry.purpose')}<select name="purpose">{purposes.map((p, i) => <option key={p} value={p}>{t(`enquiry.p${i}` as MessageKey)}</option>)}</select></label>
          <label className="full">{t('enquiry.message')}<textarea name="message" rows={3} maxLength={1000} /></label>
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {error && <p className="full enquiry-error" role="alert">{t(error)}</p>}
          {state === 'done' && <p className="full enquiry-ok" role="status">{t('enquiry.success')}</p>}
          <button className="full enquiry-submit" disabled={state === 'sending'} data-track="Submit Enquiry">{t('enquiry.submit')}</button>
        </form>
        <a className="enquiry-wa" href={whatsappLink} target="_blank" rel="noreferrer">{t('enquiry.whatsapp')}</a>
      </div>
    </section>
  )
}
