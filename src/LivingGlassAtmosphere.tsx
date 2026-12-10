import { useEffect, useRef } from 'react'

type Props = { theme?: 'sangam' | 'founder' }

/** Quiet ambient glass details that sit behind content and never capture input. */
export default function LivingGlassAtmosphere({ theme = 'sangam' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.innerWidth < 700
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5)

    let w = 0
    let h = 0
    let raf = 0
    let last = 0

    let particles: {
      x: number
      y: number
      r: number
      vx: number
      vy: number
      phase: number
      alpha: number
      gold: boolean
    }[] = []

    const count = small ? 22 : 46

    const create = (initial = false) => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + Math.random() * 18,
      r: 0.45 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.12 - Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.36,
      gold: Math.random() > 0.28,
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height

      if (!w || !h) return

      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = Array.from({ length: count }, () => create(true))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      for (const p of particles) {
        p.phase += 0.018
        p.x += p.vx + Math.sin(p.phase) * 0.055
        p.y += p.vy

        if (p.y < -8) Object.assign(p, create())

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase)
        ctx.globalAlpha = p.alpha * twinkle
        ctx.fillStyle = p.gold
          ? theme === 'founder'
            ? '#d78a43'
            : '#e5c67e'
          : '#fff8e9'

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1
    }

    resize()

    if (reduced) {
      draw()
      const observer = new ResizeObserver(() => {
        resize()
        draw()
      })
      observer.observe(canvas)
      return () => observer.disconnect()
    }

    let visible = true

    const frame = (time: number) => {
      raf = 0

      if (!visible || document.visibilityState !== 'visible') return

      if (!small || time - last > 32) {
        draw()
        last = time
      }

      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (!raf && visible && document.visibilityState === 'visible') {
        raf = requestAnimationFrame(frame)
      }
    }

    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      visible ? start() : stop()
    })

    io.observe(canvas)

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const visibility = () => {
      document.visibilityState === 'visible' ? start() : stop()
    }

    document.addEventListener('visibilitychange', visibility)

    start()

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [theme])

  return (
    <div
      className={`living-glass-atmosphere living-glass-atmosphere--${theme}`}
      aria-hidden="true"
    >
      <div className="lg-atmosphere-glow" />
      <div className="lg-atmosphere-beam" />
      <span className="lg-ring lg-ring--one" />
      <span className="lg-ring lg-ring--two" />
      <span className="lg-frame lg-frame--one" />
      <span className="lg-frame lg-frame--two" />
      <span className="lg-orb" />
      <canvas ref={canvasRef} className="lg-dust" />
    </div>
  )
}
