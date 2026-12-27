import { ArrowRight } from 'lucide-react'
import { useI18n } from './i18n/I18nProvider'

const base = import.meta.env.BASE_URL

/** Compact wordmark above a fully visible, uncropped water video. */
export default function WaterHeroAnimation() {
  const { t } = useI18n()

  return (
    <>
      <style>{`
        .dga-water-intro {
          position: relative;
          z-index: 1;
          width: 100%;
          box-sizing: border-box;
          padding: 18px 16px 12px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #fffdf7;
        }
        .dga-water-intro__logo {
          display: block;
          width: min(190px, 48vw);
          height: auto;
          max-height: 64px;
          object-fit: contain;
        }
        .water-hero {
          position: relative;
          z-index: 1;
          isolation: isolate;
          width: 100%;
          height: clamp(190px, 31vw, 390px);
          min-height: 0;
          max-height: 390px;
          margin: 0;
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
          inset: auto 16px 14px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
        }
        .water-hero__actions .btn {
          min-height: 40px;
          padding-inline: 16px;
          font-size: .875rem;
        }
        @media (max-width: 600px) {
          .dga-water-intro { padding: 12px 12px 8px; }
          .dga-water-intro__logo {
            width: min(158px, 46vw);
            max-height: 52px;
          }
          .water-hero {
            height: 210px;
            min-height: 210px;
            max-height: 210px;
          }
          .water-hero__video { object-fit: contain; }
          .water-hero__actions {
            inset: auto 8px 8px;
            gap: 7px;
          }
          .water-hero__actions .btn {
            min-height: 34px;
            padding-inline: 10px;
            font-size: .76rem;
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
