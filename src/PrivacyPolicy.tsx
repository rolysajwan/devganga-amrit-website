import { ArrowLeft } from 'lucide-react'
import { useI18n } from './i18n/I18nProvider'

const base = import.meta.env.BASE_URL

function PrivacyPolicy() {
const { lang, t } = useI18n()

return (
<main className="section-pad">
<div style={{ maxWidth: '850px', margin: '0 auto' }}>
<a
href={base}
className="underlined-link"
>
<ArrowLeft size={16} /> {t('legal.back')}
</a>

    <p className="eyebrow" style={{ marginTop: '40px' }}>
      {t('legal.eyebrow')}
    </p>

    <h1 style={{ marginBottom: '16px' }}>
      {t('legal.privacy.title.a')} <em>{t('legal.privacy.title.b')}</em>
    </h1>

    <p style={{ lineHeight: 1.8 }}>
      {t('legal.updated')}
    </p>

    {lang !== 'en' && (
      <p style={{ lineHeight: 1.8 }}>
        <em>{t('legal.notice')}</em>
      </p>
    )}

    <p style={{ lineHeight: 1.9 }}>
      DevGanga Amrit respects your privacy. This Privacy
      Policy explains how information may be handled when
      you visit our website, contact us, or enquire about
      our products.
    </p>

    <h2>1. Information We May Receive</h2>
    <p style={{ lineHeight: 1.9 }}>
      If you contact us by email, telephone or WhatsApp,
      you may choose to share information such as your
      name, contact details and the contents of your
      enquiry. Please share only information necessary
      for your enquiry.
    </p>

    <h2>2. How We Use Information</h2>
    <p style={{ lineHeight: 1.9 }}>
      Information you provide may be used to respond to
      enquiries, provide product information, communicate
      with you about your request and maintain business
      records where appropriate.
    </p>

    <h2>3. WhatsApp and External Services</h2>
    <p style={{ lineHeight: 1.9 }}>
      Our website may link to WhatsApp, email and
      telephone services. When you use these services,
      your interactions may be handled under the relevant
      service provider's own privacy policy and terms.
      Please review those policies before sharing
      personal information.
    </p>

    <h2>4. Cookies and Website Hosting</h2>
    <p style={{ lineHeight: 1.9 }}>
      Our website is hosted by a third-party provider. The host
      and other service providers may process technical
      information, such as access logs, as part of
      providing and securing their services. We do not
      claim that this website uses no cookies or tracking
      technologies; their use may depend on the services
      enabled.
    </p>

    <h2>5. Sharing of Information</h2>
    <p style={{ lineHeight: 1.9 }}>
      We do not sell your personal contact information.
      Information may be processed by service providers
      when necessary to operate the website or respond
      to your enquiry, or disclosed when required by
      applicable law.
    </p>

    <h2>6. Data Security and Retention</h2>
    <p style={{ lineHeight: 1.9 }}>
      We take reasonable care when handling information
      received through our communication channels.
      However, no internet transmission or electronic
      storage method can be guaranteed to be completely
      secure. Information is retained only as long as
      reasonably necessary for its purpose or as required
      by law.
    </p>

    <h2>7. Your Choices</h2>
    <p style={{ lineHeight: 1.9 }}>
      You may choose what information you share with us.
      You can contact us to ask about personal information
      you have provided or to request correction or
      deletion, subject to applicable legal obligations.
    </p>

    <h2>8. Children's Privacy</h2>
    <p style={{ lineHeight: 1.9 }}>
      This website is intended for a general audience
      and is not designed to knowingly collect personal
      information from children.
    </p>

    <h2>9. Changes to This Policy</h2>
    <p style={{ lineHeight: 1.9 }}>
      We may update this Privacy Policy as our website
      and business practices change. The latest version
      will be published on this page with an updated
      revision date.
    </p>

    <h2>10. Contact Us</h2>
    <p style={{ lineHeight: 1.9 }}>
      If you have questions about this Privacy Policy,
      contact DevGanga Amrit:
    </p>

    <p style={{ lineHeight: 2 }}>
      Email:{' '}
      <a href="mailto:devgangaamrit@gmail.com">
        devgangaamrit@gmail.com
      </a>
      <br />
      Phone:{' '}
      <a href="tel:+919643345474">
        +91 96433 45474
      </a>
    </p>

    <p style={{ lineHeight: 1.8, marginTop: '40px' }}>
      DevGanga Amrit · Inspired by Devprayag,
      Uttarakhand, India.
    </p>
  </div>
</main>

)
}

export default PrivacyPolicy
