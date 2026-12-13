import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import './DevGangaLogoAnimation.css'

const base = import.meta.env.BASE_URL

export default function DevGangaLogoAnimation() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const logo = root.querySelector<HTMLElement>('.dga-logo-animation__art')
    if (!logo) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduceMotion) return

    const ctx = gsap.context(() => {
      gsap.set(logo, {
        opacity: 0,
        y: 12,
        scale: 0.985,
        transformOrigin: '50% 50%',
      })

      gsap.to(logo, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.35,
        ease: 'power3.out',
        delay: 0.12,
        clearProps: 'transform',
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      className="dga-logo-animation"
      ref={rootRef}
      aria-label="DevGanga Amrit logo"
    >
      <div className="dga-logo-animation__stage">
        <div className="dga-logo-animation__art">
          <img
            src={`${base}images/devganga-logo-official.png`}
            alt="DevGanga Amrit"
            width="1536"
            height="1536"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}
