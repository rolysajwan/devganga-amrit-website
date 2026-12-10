/* =====================================================================
   DEVGANGA AMRIT — Living Light × Liquid Glass atmosphere
   public/living-glass-atmosphere.js   (complete replacement)

   One shared, self-contained script for the main site and the Founder
   page. It:
     1. loads living-glass-atmosphere.css (if the page has not already),
     2. builds a single fixed, pointer-events:none scene behind the page,
     3. runs the golden dust canvas (paused when the tab is hidden),
     4. moves the internal layers a few pixels as the page scrolls.

   Safe to include more than once: a global flag stops duplicate scenes
   and duplicate animation loops.
===================================================================== */
(function () {
  'use strict';

  if (window.__dgaAtmosphere) return;

  var doc = document;
  var root = doc.documentElement;
  var script = doc.currentScript;

  /* ---------------- 1. stylesheet ---------------- */

  function ensureStylesheet(onReady) {
    var existing = doc.querySelector('link[href*="living-glass-atmosphere.css"]');
    if (existing) {
      onReady();
      return;
    }
    var href = 'living-glass-atmosphere.css';
    if (script && script.src) {
      href = script.src.replace(/living-glass-atmosphere\.js(\?.*)?$/, 'living-glass-atmosphere.css$1');
    }
    var link = doc.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = onReady;
    link.onerror = onReady;
    doc.head.appendChild(link);
  }

  /* ---------------- 2. markup ---------------- */

  var SHAPES_FAR =
    '<span class="dga-ambient a"></span><span class="dga-ambient b"></span>' +
    '<span class="dga-shape dga-ring r3"></span><span class="dga-shape dga-ring r5"></span>' +
    '<span class="dga-shape dga-frame f3"></span><span class="dga-shape dga-frame f4"></span><span class="dga-shape dga-frame f7"></span>' +
    '<span class="dga-shape dga-bubble b1"></span><span class="dga-shape dga-bubble b3"></span><span class="dga-shape dga-bubble b4"></span>' +
    '<span class="dga-shape dga-bubble b6"></span><span class="dga-shape dga-bubble b8"></span><span class="dga-shape dga-bubble b9"></span>';

  var SHAPES_NEAR =
    '<span class="dga-shape dga-ring r1"></span><span class="dga-shape dga-ring r2"></span>' +
    '<span class="dga-shape dga-ring r4"></span><span class="dga-shape dga-ring r6"></span>' +
    '<span class="dga-shape dga-frame f1"></span><span class="dga-shape dga-frame f2"></span>' +
    '<span class="dga-shape dga-frame f5"></span><span class="dga-shape dga-frame f6"></span>' +
    '<span class="dga-shape dga-bubble b2"></span><span class="dga-shape dga-bubble b5"></span><span class="dga-shape dga-bubble b7"></span>';

  var LANDSCAPE =
    '<svg class="dga-landscape" viewBox="0 0 1440 700" preserveAspectRatio="none" focusable="false">' +
    '<defs>' +
    '<linearGradient id="dgaMountainFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6e7f2" stop-opacity=".64"/><stop offset="1" stop-color="#edf5f8" stop-opacity=".16"/></linearGradient>' +
    '<linearGradient id="dgaMountainNear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3dce9" stop-opacity=".46"/><stop offset="1" stop-color="#e7f2f5" stop-opacity=".24"/></linearGradient>' +
    '</defs>' +
    '<path fill="url(#dgaMountainFar)" d="M-20 380L90 300 170 330 300 180 410 285 525 225 635 330 770 155 880 280 1000 210 1110 315 1220 235 1330 300 1460 260V720H-20Z"/>' +
    '<path fill="url(#dgaMountainNear)" d="M-20 470L130 395 260 430 390 335 520 405 650 370 770 435 910 345 1050 420 1180 365 1310 425 1460 385V720H-20Z"/>' +
    '<path fill="#f4f8f8" fill-opacity=".24" d="M270 199l30-19 28 27-28-8-12 10zM740 185l30-30 30 35-31-13-12 15zM970 230l30-20 27 25-26-9-13 8z"/>' +
    '</svg>';

  var SCENE_HTML =
    '<div class="dga-g" data-dga="light">' +
    '<div class="dga-sun"></div><div class="dga-halo"></div><div class="dga-beam"></div>' +
    '<div class="dga-loop"></div><div class="dga-orb"></div>' +
    '</div>' +
    '<div class="dga-horizon"></div>' +
    '<div class="dga-g" data-dga="land">' + LANDSCAPE + '<div class="dga-river"></div></div>' +
    '<div class="dga-g" data-dga="river"><div class="dga-river-light"></div></div>' +
    '<div class="dga-g" data-dga="far">' + SHAPES_FAR + '</div>' +
    '<div class="dga-g" data-dga="near">' + SHAPES_NEAR + '</div>' +
    '<canvas class="dga-dust"></canvas>' +
    '<div class="dga-fg"></div>';

  /** Remove leftovers of earlier background experiments so nothing doubles up. */
  function removeLegacy() {
    var sel = '.glass-sphere-scene, .glass-geometry, body > .scene, body > canvas#dust';
    var list = doc.querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) {
      if (list[i].parentNode) list[i].parentNode.removeChild(list[i]);
    }
  }

  /* ---------------- 3. motion preference ---------------- */

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() {
    return !!(motionQuery && motionQuery.matches);
  }

  /* ---------------- 4. mount ---------------- */

  function mount() {
    if (doc.getElementById('dga-atmosphere')) return;
    removeLegacy();

    var scene = doc.createElement('div');
    scene.id = 'dga-atmosphere';
    scene.className = 'dga-atmo';
    scene.setAttribute('aria-hidden', 'true');
    scene.style.visibility = 'hidden'; // revealed once the stylesheet is applied
    scene.innerHTML = SCENE_HTML;
    doc.body.insertBefore(scene, doc.body.firstChild);
    root.classList.add('dga-on'); // lets the stylesheet adapt opaque sections

    ensureStylesheet(function () {
      scene.style.visibility = '';
    });

    var layers = {
      light: scene.querySelector('[data-dga="light"]'),
      land: scene.querySelector('[data-dga="land"]'),
      river: scene.querySelector('[data-dga="river"]'),
      far: scene.querySelector('[data-dga="far"]'),
      near: scene.querySelector('[data-dga="near"]')
    };
    var canvas = scene.querySelector('.dga-dust');

    var dust = createDust(canvas);
    var scroll = createScrollResponse(layers);

    window.__dgaAtmosphere = {
      destroy: function () {
        dust.destroy();
        scroll.destroy();
        if (scene.parentNode) scene.parentNode.removeChild(scene);
        root.classList.remove('dga-on');
        window.__dgaAtmosphere = null;
      }
    };
  }

  /* ---------------- 5. golden dust (canvas) ---------------- */

  function createDust(canvas) {
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, dpr = 1, particles = [];
    var raf = 0, last = 0, running = false;
    var small = false;

    function particle(initial) {
      var depth = 0.3 + Math.random() * 0.8;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + Math.random() * 25,
        r: (0.45 + Math.random() * 1.2) * depth,
        speed: (0.12 + Math.random() * 0.34) * depth,
        drift: (Math.random() - 0.5) * 0.18,
        phase: Math.random() * 6.28,
        alpha: 0.14 + Math.random() * 0.48,
        warm: Math.random()
      };
    }

    function resize() {
      var nw = window.innerWidth;
      var nh = window.innerHeight;
      // Ignore small height changes (mobile toolbars showing/hiding).
      if (w && nw === w && Math.abs(nh - h) < 140) return;
      small = nw < 700;
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5);
      w = nw;
      h = nh;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(w / 12);
      count = small ? Math.min(46, Math.max(30, count)) : Math.min(100, Math.max(38, count));
      particles = [];
      for (var i = 0; i < count; i++) particles.push(particle(true));
    }

    function frame(t) {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      var minGap = small ? 33 : 0; // ~30 fps on phones
      if (minGap && t - last < minGap) return;
      var dt = Math.min(2, (t - (last || t)) / 16.67);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.phase += 0.018 * dt;
        p.y -= p.speed * dt;
        p.x += (p.drift + Math.sin(p.phase) * 0.07) * dt;
        if (p.y < -5) {
          var np = particle(false);
          np.x = Math.random() * w;
          particles[i] = p = np;
        }
        var tw = 0.55 + 0.45 * Math.sin(p.phase);
        var a = p.alpha * tw;
        var r = p.r * (0.8 + tw * 0.25);
        if (p.r > 1) {
          var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5);
          g.addColorStop(0, 'rgba(238,195,111,' + (a * 0.28).toFixed(3) + ')');
          g.addColorStop(1, 'rgba(238,195,111,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 5, 0, 6.2832);
          ctx.fill();
        }
        ctx.fillStyle = p.warm > 0.28
          ? 'rgba(214,170,88,' + a.toFixed(3) + ')'
          : 'rgba(240,210,140,' + (a + 0.08).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, 6.2832);
        ctx.fill();
      }
    }

    function start() {
      if (running || reduced() || doc.hidden) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    var resizeTimer = 0;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    }
    function onVisibility() {
      if (doc.hidden) stop();
      else start();
    }
    function onMotionChange() {
      if (reduced()) {
        stop();
        ctx.clearRect(0, 0, w, h);
      } else {
        start();
      }
    }

    resize();
    window.addEventListener('resize', onResize, { passive: true });
    doc.addEventListener('visibilitychange', onVisibility);
    if (motionQuery) {
      if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
      else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);
    }
    start();

    return {
      destroy: function () {
        stop();
        clearTimeout(resizeTimer);
        window.removeEventListener('resize', onResize);
        doc.removeEventListener('visibilitychange', onVisibility);
        if (motionQuery) {
          if (motionQuery.removeEventListener) motionQuery.removeEventListener('change', onMotionChange);
          else if (motionQuery.removeListener) motionQuery.removeListener(onMotionChange);
        }
      }
    };
  }

  /* ---------------- 6. scroll response ---------------- */

  /* The scene itself never scrolls. Only these inner layers shift a few
     pixels as scroll progress goes from 0 (top) to 1 (bottom). */
  function createScrollResponse(layers) {
    var target = 0, current = 0, maxScroll = 1, raf = 0, ro = null;

    function measure() {
      maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
    }

    function apply(p) {
      var k = window.innerWidth < 700 ? 0.5 : 1; // calmer on phones
      layers.light.style.transform = 'translate3d(0,' + (-p * 34 * k).toFixed(2) + 'px,0)';
      layers.land.style.transform = 'translate3d(0,' + (p * 14 * k).toFixed(2) + 'px,0)';
      layers.river.style.transform = 'translate3d(' + ((p - 0.5) * 80 * k).toFixed(2) + 'px,0,0)';
      layers.far.style.transform =
        'translate3d(' + (-p * 22 * k).toFixed(2) + 'px,' + (-p * 38 * k).toFixed(2) + 'px,0)';
      layers.near.style.transform =
        'translate3d(' + (p * 18 * k).toFixed(2) + 'px,' + (-p * 80 * k).toFixed(2) + 'px,0)';
    }

    function tick() {
      raf = 0;
      current += (target - current) * 0.1;
      if (Math.abs(target - current) < 0.0005) current = target;
      apply(current);
      if (current !== target) raf = requestAnimationFrame(tick);
    }

    function onScroll() {
      if (reduced()) return;
      target = Math.min(1, Math.max(0, (window.pageYOffset || root.scrollTop || 0) / maxScroll));
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function onResize() {
      measure();
      onScroll();
    }

    measure();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    if (window.ResizeObserver) {
      ro = new ResizeObserver(onResize);
      ro.observe(doc.body);
    }

    return {
      destroy: function () {
        if (raf) cancelAnimationFrame(raf);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        if (ro) ro.disconnect();
      }
    };
  }

  /* ---------------- boot ---------------- */

  window.__dgaAtmosphere = { pending: true };
  function boot() {
    window.__dgaAtmosphere = null;
    mount();
  }
  if (doc.body) boot();
  else doc.addEventListener('DOMContentLoaded', boot, { once: true });
})();
