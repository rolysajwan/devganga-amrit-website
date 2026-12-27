import { ArrowRight } from 'lucide-react'
import { useI18n } from './i18n/I18nProvider'

const base = import.meta.env.BASE_URL

/** Silent water video with stationary, existing-theme CTA buttons overlaid. */
export default function WaterHeroAnimation() {
  const { t } = useI18n()

  return (
    <section className="water-hero" aria-label="DevGanga Amrit water animation">
      <video
        className="water-hero__video"
        src={`${base}videos/water-loop.mp4`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="water-hero__shade" aria-hidden="true" />
      <div className="water-hero__actions">
        <a href="#devprayag" className="btn btn-primary">
          {t('hero.cta.origin')} <ArrowRight size={17} />
        </a>
        <a href="#story" className="btn btn-glass">
          Our Story
        </a>
      </div>
    </section>
  )
}
