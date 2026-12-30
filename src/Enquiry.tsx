import { FormEvent, useState } from 'react'
import { useI18n } from './i18n/I18nProvider'
import type { MessageKey } from './i18n/messages'
import { INDIA_DISTRICTS } from './indiaDistricts'

const states = Object.keys(INDIA_DISTRICTS)
const quantities = ['1 Bottle', '5 Bottles', '10 Bottles', 'Bulk Order'] as const

export default function Enquiry({ whatsappLink }: { whatsappLink: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState<MessageKey | ''>('')
  const [selectedState, setSelectedState] = useState('')
  const [selectedDistrict, setSelectedDistrict] = useState('')
  const { t } = useI18n()
  const districts = selectedState ? INDIA_DISTRICTS[selectedState] ?? [] : []

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (!data.name?.trim() || !data.mobile?.trim() || !data.state || !data.district) {
      setError('enquiry.errRequired')
      return
    }
    if (!/^\d{10}$/.test(data.mobile.trim())) {
      setError('enquiry.errMobile')
      return
    }
    if (!INDIA_DISTRICTS[data.state]?.includes(data.district)) {
      setError('enquiry.errStateDistrict')
      return
    }
    setError('')
    setStatus('sending')
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.name.trim(),
          mobile: data.mobile.trim(),
          state: data.state,
          district: data.district,
          city: data.city?.trim() ?? '',
          quantity: data.quantity ?? '',
          message: data.message?.trim() ?? '',
          website: data.website ?? '',
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.ok) throw new Error('submit-failed')
      form.reset()
      setSelectedState('')
      setSelectedDistrict('')
      setStatus('done')
      ;(window as any).dgaTrack?.('lead', 'Website Enquiry Form')
    } catch {
      setStatus('idle')
      setError('enquiry.errSend')
    }
  }

  return (
    <section className="enquiry section" id="enquiry">
      <div className="wrap enquiry-box">
        <h2>{t('enquiry.title')}</h2>
        <p>{t('enquiry.subtitle')}</p>
        <form onSubmit={submit} noValidate data-manual-track>
          <label htmlFor="enquiry-name">{t('enquiry.name')} *
            <input id="enquiry-name" name="name" autoComplete="name" maxLength={100} placeholder={t('enquiry.namePlaceholder')} required />
          </label>
          <label htmlFor="enquiry-mobile">{t('enquiry.mobile')} *
            <input id="enquiry-mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} pattern="[0-9]{10}" placeholder={t('enquiry.mobilePlaceholder')} required />
          </label>
          <label htmlFor="enquiry-state">{t('enquiry.state')} *
            <select id="enquiry-state" name="state" value={selectedState} onChange={(event) => { setSelectedState(event.target.value); setSelectedDistrict(''); setError('') }} required>
              <option value="">{t('enquiry.statePlaceholder')}</option>
              {states.map((stateName) => <option key={stateName} value={stateName}>{stateName}</option>)}
            </select>
          </label>
          <label htmlFor="enquiry-district">{t('enquiry.district')} *
            <select id="enquiry-district" name="district" value={selectedDistrict} onChange={(event) => { setSelectedDistrict(event.target.value); setError('') }} disabled={!selectedState} required>
              <option value="">{t('enquiry.districtPlaceholder')}</option>
              {districts.map((district) => <option key={district} value={district}>{district}</option>)}
            </select>
          </label>
          <label htmlFor="enquiry-city">{t('enquiry.city')}
            <input id="enquiry-city" name="city" autoComplete="address-level2" maxLength={80} placeholder={t('enquiry.cityPlaceholder')} />
          </label>
          <label htmlFor="enquiry-quantity">{t('enquiry.quantity')}
            <select id="enquiry-quantity" name="quantity" defaultValue="">
              <option value="">{t('enquiry.quantityPlaceholder')}</option>
              {quantities.map((quantity, index) => <option key={quantity} value={quantity}>{t(`enquiry.q${index}` as MessageKey)}</option>)}
            </select>
          </label>
          <label className="full" htmlFor="enquiry-message">{t('enquiry.message')}
            <textarea id="enquiry-message" name="message" rows={3} maxLength={1000} placeholder={t('enquiry.messagePlaceholder')} />
          </label>
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {error && <p className="full enquiry-error" role="alert">{t(error)}</p>}
          {status === 'done' && <p className="full enquiry-ok" role="status">{t('enquiry.success')}</p>}
          <button className="full enquiry-submit" type="submit" disabled={status === 'sending'} data-track="Submit Enquiry">
            {status === 'sending' ? t('enquiry.sending') : t('enquiry.submit')}
          </button>
        </form>
        <a className="enquiry-wa" href={whatsappLink} target="_blank" rel="noreferrer">{t('enquiry.whatsapp')}</a>
      </div>
    </section>
  )
}
