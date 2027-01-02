import type { CSSProperties } from 'react'
import { Home, Mail, Package, Plus } from 'lucide-react'
import { useI18n } from './i18n/I18nProvider'

const base = import.meta.env.BASE_URL

const labels: Record<string, [string, string, string]> = {
  en: ['Explore', 'Close', 'Contact'],
  hi: ['देखें', 'बंद करें', 'संपर्क'],
  bn: ['দেখুন', 'বন্ধ', 'যোগাযোগ'],
  mr: ['पहा', 'बंद', 'संपर्क'],
  ta: ['பார்க்க', 'மூடு', 'தொடர்பு'],
}

/** Keep the intro below the floating navigation; preserve the water video's square frame. */
export default function WaterHeroAnimation() {
  const { t, lang } = useI18n()
  const [explore, close, contact] = labels[lang] ?? labels.en
  const items = [
    ['#home', t('nav.home'), Home],
    ['#product', t('nav.product'), Package],
    ['#contact', contact, Mail],
  ] as const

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
          width: min(calc(100% - 32px), 760px);
          aspect-ratio: 1 / 1;
          height: auto;
          min-height: 0;
          max-height: none;
          margin: 0 auto 28px;
          padding: 0;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, .96);
          border-radius: 30px;
          background: #4c9fc9;
          box-shadow:
            0 0 0 1px rgba(126, 145, 129, .14),
            0 5px 0 rgba(255, 255, 255, .58),
            0 16px 30px -19px rgba(17, 35, 29, .30);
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
        .water-hero::before {
          content: "";
          position: absolute;
          z-index: 2;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          box-shadow:
            inset 0 7px 13px rgba(12, 39, 46, .16),
            inset 0 2px 4px rgba(9, 31, 37, .12),
            inset 0 -7px 12px rgba(255, 255, 255, .48),
            inset 6px 0 10px rgba(20, 53, 57, .07),
            inset -6px 0 10px rgba(20, 53, 57, .07);
          border: 1px solid rgba(255, 255, 255, .52);
        }
        @media (min-width: 761px) {
          .dga-water-intro { padding-top: 72px; }
        }
        @media (max-width: 600px) {
          .dga-water-intro { padding: 78px 12px 10px; }
          .dga-water-intro__logo { width: min(245px, 68vw); max-height: 76px; }
          .water-hero {
            width: calc(100% - 24px);
            aspect-ratio: 1 / 1;
            border-radius: 24px;
            margin-bottom: 22px;
            box-shadow: 0 0 0 1px rgba(126, 145, 129, .14), 0 5px 0 rgba(255, 255, 255, .60), 0 14px 26px -18px rgba(17, 35, 29, .28);
          }
          .water-hero__video { object-fit: contain; }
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
        <div className="dga-dial">
          <button type="button" className="dga-bubble dga-toggle" aria-expanded="false">
            <Plus aria-hidden="true" />
            <span className="dga-on">{explore}</span>
            <span className="dga-off">{close}</span>
          </button>
          <div className="dga-plate">
            <div className="dga-face">
              {items.map(([href, label, Icon], i) => (
                <a key={href} href={href} className="dga-bubble dga-item" style={{ '--i': i } as CSSProperties}>
                  <Icon aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
