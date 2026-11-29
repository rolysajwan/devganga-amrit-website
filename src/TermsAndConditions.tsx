
import { ArrowLeft } from 'lucide-react'
import { useI18n } from './i18n/I18nProvider'

const base = import.meta.env.BASE_URL

function TermsAndConditions() {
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
      {t('legal.terms.title.a')} <em>{t('legal.terms.title.b')}</em>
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
      Welcome to the DevGanga Amrit website. By accessing
      or using this website, you agree to these Terms &
      Conditions. If you do not agree, please discontinue
      using the website.
    </p>

    <h2>1. About DevGanga Amrit</h2>
    <p style={{ lineHeight: 1.9 }}>
      DevGanga Amrit is a spiritual heritage brand inspired
      by Devprayag, Uttarakhand. The website provides
      information about our brand and our Ganga Jal product
      intended for religious and ritual use.
    </p>

    <h2>2. Product Information</h2>
    <p style={{ lineHeight: 1.9 }}>
      Product descriptions, images, packaging and other
      details are provided for general information.
      Actual packaging or appearance may vary. Please
      contact us to confirm current product details
      before placing an order.
    </p>

    <p style={{ lineHeight: 1.9 }}>
      Our Ganga Jal product is intended for religious and
      ritual use only. It is not intended for drinking.
    </p>

    <h2>3. Enquiries and Orders</h2>
    <p style={{ lineHeight: 1.9 }}>
      Contacting us through this website, telephone,
      email or WhatsApp is an enquiry and does not by
      itself constitute a confirmed order. Product
      availability, price, delivery arrangements and
      payment terms must be confirmed directly with us.
    </p>

    <h2>4. Pricing and Payment</h2>
    <p style={{ lineHeight: 1.9 }}>
      Unless a price and payment method are expressly
      displayed and confirmed, prices and payment
      arrangements are subject to confirmation before
      an order is accepted. We will communicate any
      applicable charges before confirming an order.
    </p>

    <h2>5. Shipping, Cancellation and Returns</h2>
    <p style={{ lineHeight: 1.9 }}>
      Delivery availability, shipping charges, estimated
      delivery times, cancellation eligibility and return
      or refund arrangements will be communicated before
      an order is confirmed. Nothing in these terms
      excludes rights that cannot legally be excluded
      under applicable law.
    </p>

    <h2>6. Acceptable Use</h2>
    <p style={{ lineHeight: 1.9 }}>
      You agree not to misuse this website, attempt
      unauthorised access, interfere with its operation
      or use it for unlawful activities.
    </p>

    <h2>7. Intellectual Property</h2>
    <p style={{ lineHeight: 1.9 }}>
      Unless otherwise stated, the website's original
      brand name, logo, text and design elements belong
      to DevGanga Amrit or are used with permission.
      You may not reproduce or use these materials
      commercially without appropriate authorisation.
    </p>

    <h2>8. External Links</h2>
    <p style={{ lineHeight: 1.9 }}>
      This website may link to third-party services,
      including WhatsApp. We do not control external
      websites and are not responsible for their
      content or policies. Your use of those services
      is subject to their own terms.
    </p>

    <h2>9. Website Availability</h2>
    <p style={{ lineHeight: 1.9 }}>
      We aim to keep the website accessible and its
      information current, but uninterrupted access
      cannot be guaranteed. We may update, change or
      temporarily suspend website content when needed.
    </p>

    <h2>10. Limitation of Liability</h2>
    <p style={{ lineHeight: 1.9 }}>
      To the extent permitted by applicable law,
      DevGanga Amrit is not responsible for losses
      arising from temporary website unavailability
      or reliance on general website information.
      These terms do not limit liability where such
      limitation is prohibited by law.
    </p>

    <h2>11. Changes to These Terms</h2>
    <p style={{ lineHeight: 1.9 }}>
      We may revise these Terms & Conditions as our
      website or business practices change. Updated
      terms will be published on this page with a
      revised date.
    </p>

    <h2>12. Applicable Law</h2>
    <p style={{ lineHeight: 1.9 }}>
      These terms are subject to applicable laws of
      India. Any dispute will be handled by the
      appropriate forum as determined under applicable
      law.
    </p>

    <h2>13. Contact Us</h2>
    <p style={{ lineHeight: 1.9 }}>
      For questions about these Terms & Conditions,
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

export default TermsAndConditions
