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
        .water-hero__actions {
          position: absolute;
          z-index: 3;
          inset: auto 16px 16px;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }
        .water-hero__actions .btn {
          position: relative;
          isolation: isolate;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 46px;
          padding: 0 19px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.72);
          border-radius: 999px;
          color: #17364a;
          font-size: .875rem;
          font-weight: 600;
          line-height: 1;
          text-decoration: none;
          -webkit-backdrop-filter: blur(22px) saturate(175%);
          backdrop-filter: blur(22px) saturate(175%);
          box-shadow:
            inset 0 1.5px 0 rgba(255,255,255,.96),
            inset 0 -1px 0 rgba(30,73,94,.12),
            inset 1px 0 0 rgba(255,255,255,.45),
            0 0 0 1px rgba(255,255,255,.18),
            0 7px 18px -8px rgba(7,37,55,.42),
            0 2px 5px rgba(7,37,55,.16);
          transition: transform .28s cubic-bezier(.2,.8,.2,1), box-shadow .28s ease, background .28s ease;
        }
        .water-hero__actions .btn::before {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: linear-gradient(125deg,rgba(255,255,255,.76),rgba(255,255,255,.18) 38%,rgba(150,220,247,.22) 70%,rgba(255,255,255,.42));
          opacity: .92;
        }
        .water-hero__actions .btn::after {
          content: "";
          position: absolute;
          z-index: -1;
          top: -65%;
          left: -35%;
          width: 42%;
          height: 230%;
          border-radius: 50%;
          pointer-events: none;
          background: linear-gradient(90deg,transparent,rgba(255,255,255,.65),transparent);
          transform: translateX(-180%) rotate(22deg);
          transition: transform .65s cubic-bezier(.2,.8,.2,1);
        }
        .water-hero__actions .btn:hover {
          transform: translateY(-2px);
          box-shadow: inset 0 1.5px 0 #fff, inset 0 -1px 0 rgba(30,73,94,.1), 0 0 0 1px rgba(255,255,255,.35), 0 12px 24px -8px rgba(7,37,55,.46);
        }
        .water-hero__actions .btn:hover::after { transform: translateX(420%) rotate(22deg); }
        .water-hero__actions .btn:active { transform: translateY(0) scale(.97); }
        .water-hero__actions .btn-primary {
          color: #12384c;
          background: linear-gradient(135deg,rgba(248,253,255,.82),rgba(179,226,246,.54));
        }
        .water-hero__actions .btn-glass {
          color: #f7fcff;
          background: linear-gradient(135deg,rgba(17,66,91,.42),rgba(24,95,125,.24));
          border-color: rgba(255,255,255,.66);
          text-shadow: 0 1px 5px rgba(5,31,46,.38);
          box-shadow: inset 0 1.5px 0 rgba(255,255,255,.78), inset 0 -1px 0 rgba(4,34,51,.2), 0 7px 18px -8px rgba(7,37,55,.48);
        }
        .water-hero__actions .btn-glass::before { background: linear-gradient(130deg,rgba(255,255,255,.28),rgba(160,222,246,.12) 48%,rgba(255,255,255,.06)); }
        @media (prefers-reduced-motion: reduce) {
          .water-hero__actions .btn, .water-hero__actions .btn::after { transition: none; }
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
          .water-hero__actions { inset: auto 8px 10px; gap: 7px; }
          .water-hero__actions .btn { min-height: 39px; padding-inline: 13px; font-size: .78rem; }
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
