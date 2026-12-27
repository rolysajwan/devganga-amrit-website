import { ArrowRight } from 'lucide-react'
import { useI18n } from './i18n/I18nProvider'

const base = import.meta.env.BASE_URL

/** Compact official logo followed by the water video hero. */
export default function WaterHeroAnimation() {
  const { t } = useI18n()

  return (
    <>
      <style>{`
        .dga-water-brand {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          box-sizing: border-box;
          padding: 12px 16px 8px;
          background: transparent;
        }
        .dga-water-brand img {
          display: block;
          width: 76px;
          height: 76px;
          max-width: 22vw;
          object-fit: contain;
        }
        .water-hero {
          position: relative;
          isolation: isolate;
          width: 100%;
          height: clamp(210px, 28vw, 340px);
          max-height: 340px;
          min-height: 0;
          margin: 0;
          padding: 0;
          overflow: hidden;
          background: #4c9fc9;
          line-height: 0;
        }
        .water-hero__video {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          max-width: none;
          object-fit: cover;
          object-position: center;
        }
        .water-hero__shade {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(10,35,50,.02), rgba(10,35,50,.16));
        }
        .water-hero__actions {
          position: absolute;
          z-index: 2;
          inset: auto 16px 16px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          line-height: 1.2;
        }
        .water-hero__actions .btn {
          min-height: 40px;
          padding-inline: 16px;
          font-size: .875rem;
        }
        @media (max-width: 600px) {
          .dga-water-brand { padding: 10px 12px 8px; }
          .dga-water-brand img { width: 64px; height: 64px; }
          .water-hero {
            height: 190px;
            min-height: 190px;
            max-height: 190px;
          }
          .water-hero__video { object-position: center; }
          .water-hero__actions {
            inset: auto 10px 10px;
            gap: 8px;
          }
          .water-hero__actions .btn {
            min-height: 36px;
            padding-inline: 12px;
            font-size: .78rem;
          }
        }
      `}</style>

      <div className="dga-water-brand" aria-label="DevGanga Amrit">
        <img
          src={`${base}images/devganga-logo-official.png`}
          width={1536}
          height={1536}
          alt="DevGanga Amrit official logo"
          decoding="async"
        />
      </div>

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
    </>
  )
}
