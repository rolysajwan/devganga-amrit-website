import { ArrowRight } from 'lucide-react'
import { useI18n } from './i18n/I18nProvider'

const base = import.meta.env.BASE_URL

/** Keep the intro below the floating navigation; preserve the water video's square frame. */
export default function WaterHeroAnimation() {
  const { t } = useI18n()

  return (
    <>
      <style>{`
        .dga-water-intro {
          position: relative;
          z-index: 0;
          width: 100%;
          box-sizing: border-box;
          padding: 78px 16px 10px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: transparent;
        }
        .dga-water-intro__logo {
          display: block;
          width: min(285px, 70vw);
          height: auto;
          max-height: 88px;
          object-fit: contain;
        }
        .water-hero {
          position: relative;
          z-index: 0;
          isolation: isolate;
          width: min(100%, 760px);
          aspect-ratio: 1 / 1;
          height: auto;
          min-height: 0;
          max-height: none;
          margin: 0 auto 28px;
          padding: 0;
          overflow: hidden;
          background: #4c9fc9;
          line-height: normal;
        }
        .water-hero__video {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          max-width: none;
          object-fit: contain;
          object-position: center center;
        }
        .water-hero__shade {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(10,35,50,.01), rgba(10,35,50,.12));
        }
        .water-hero__actions {
          position: absolute;
          z-index: 2;
          inset: auto 16px 16px;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }
        .water-hero__actions .btn {
          min-height: 42px;
          padding-inline: 16px;
          font-size: .875rem;
        }
        @media (min-width: 761px) {
          .dga-water-intro { padding-top: 72px; }
        }
        @media (max-width: 600px) {
          .dga-water-intro {
            padding: 78px 12px 10px;
          }
          .dga-water-intro__logo {
            width: min(245px, 68vw);
            max-height: 76px;
          }
          .water-hero {
            width: 100%;
            aspect-ratio: 1 / 1;
            margin-bottom: 22px;
          }
          .water-hero__video { object-fit: contain; }
          .water-hero__actions {
            inset: auto 8px 10px;
            gap: 7px;
          }
          .water-hero__actions .btn {
            min-height: 36px;
            padding-inline: 11px;
            font-size: .78rem;
          }
        }
      `}</style>

      <div className="dga-water-intro" aria-label="DevGanga Amrit">
        <img
          className="dga-water-intro__logo"
          src={`${base}images/devganga-wordmark-transparent.png`}
          alt="DevGanga Amrit"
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
