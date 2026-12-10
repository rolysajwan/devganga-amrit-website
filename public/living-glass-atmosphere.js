(() => {
  const canvas = document.querySelector('[data-living-glass-dust]')
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  let w = 0, h = 0, dpr = 1, raf = 0, last = 0, particles = []
  const small = innerWidth < 700
  const create = (initial = false) => ({
    x: Math.random() * w, y: initial ? Math.random() * h : h + 10,
    r: .45 + Math.random() * 1.15, vx: (Math.random() - .5) * .14,
    vy: -.12 - Math.random() * .24, phase: Math.random() * 6.28,
    alpha: .12 + Math.random() * .28, gold: Math.random() > .25
  })
  const resize = () => {
    const rect = canvas.getBoundingClientRect()
    w = rect.width; h = rect.height; dpr = Math.min(devicePixelRatio || 1, small ? 1.25 : 1.5)
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    particles = Array.from({length: small ? 20 : 42}, () => create(true))
  }
  const draw = () => {
    ctx.clearRect(0, 0, w, h)
    particles.forEach(p => {
      p.phase += .018; p.x += p.vx + Math.sin(p.phase) * .05; p.y += p.vy
      if (p.y < -8) Object.assign(p, create())
      ctx.globalAlpha = p.alpha * (.55 + .45 * Math.sin(p.phase))
      ctx.fillStyle = p.gold ? '#d78a43' : '#fff8ed'
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
    })
    ctx.globalAlpha = 1
  }
  resize()
  if (reduced) { draw(); return }
  const frame = t => {
    if (document.visibilityState === 'visible' && (!small || t - last > 32)) { draw(); last = t }
    raf = requestAnimationFrame(frame)
  }
  const start = () => { if (!raf) raf = requestAnimationFrame(frame) }
  const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0 }
  const io = new IntersectionObserver(([entry]) => entry.isIntersecting ? start() : stop())
  io.observe(canvas)
  const ro = new ResizeObserver(resize); ro.observe(canvas)
  addEventListener('resize', resize, {passive:true})
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' ? start() : stop())
  start()
})()
