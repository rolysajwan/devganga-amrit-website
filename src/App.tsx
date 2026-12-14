import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import {
  ArrowRight,
  Droplets,
  Facebook,
  Flame,
  Flower2,
  Hand,
  Instagram,
  Landmark,
  Menu,
  MessageCircle,
  Mountain,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react'
import {
  useActiveSection,
  usePointerInteractions,
  usePointerParallax,
  useReveal,
  useScrollEffects,
} from './effects'
import DevprayagDepthScene from './DevprayagDepthScene'
import DevGangaLogoAnimation from './DevGangaLogoAnimation'
import LanguageSwitcher from './LanguageSwitcher'
import { useI18n } from './i18n/I18nProvider'

const base = import.meta.env.BASE_URL
const navItems = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Our Story', href: '#story', id: 'story' },
  { label: 'Devprayag', href: '#devprayag', id: 'devprayag' },
  { label: 'The Product', href: '#product', id: 'product' },
  { label: 'Founder', href: `${base}founder/`, id: '' },
]
const sectionIds = navItems.filter((item) => item.id).map((item) => item.id)

const whatsappLink =
  'https://wa.me/919643345474?text=Hello%2C%20DEVGANGA%20AMRIT%20Team!%20I%20would%20like%20to%20know%20more%20about%20your%20Ganga%20Jal%20product.'

const img = {
  logo128: `${base}images/logo-128.png`,
  logo512: `${base}images/logo-512.png`,
  product: `${base}images/product-bottle.webp`,
  product768: `${base}images/product-bottle-768.webp`,
  confluence1088: `${base}images/devprayag-confluence-1088.webp`,
  confluence720: `${base}images/devprayag-confluence-720.webp`,
  riverside1088: `${base}images/riverside-ghat-1088.webp`,
  riverside720: `${base}images/riverside-ghat-720.webp`,
  founder: `${base}images/founder-thumb.webp`,
  aerial: `${base}images/devprayag-aerial.webp`,
  poster: `${base}images/devganga-amrit-poster.png`,
}

const occasions = [
  { label: 'Puja', Icon: Flower2 },
  { label: 'Abhishek', Icon: Droplets },
  { label: 'Havan', Icon: Flame },
  { label: 'Tarpan', Icon: Hand },
  { label: 'Shraddh', Icon: Landmark },
  { label: 'Festivals', Icon: Sparkles },
]

type Marketplace = 'amazon' | 'flipkart' | 'meesho'

// Marketplace names and the existing CTA copy. Official Flipkart / Meesho
// logo files live in public/images/marketplaces/.
const marketplaces: { id: Marketplace; name: string; logoSrc?: string }[] = [
  { id: 'amazon', name: 'Amazon' },
  { id: 'flipkart', name: 'Flipkart', logoSrc: `${base}images/marketplaces/flipkart.png` },
  { id: 'meesho', name: 'Meesho', logoSrc: `${base}images/marketplaces/meesho.png` },
]

// Amazon "a" glyph — Font Awesome Free (CC BY 4.0), fontawesome.com
function AmazonLogo() {
  return (
    <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M257.2 162.7c-48.7 1.8-169.5 15.5-169.5 117.5 0 109.5 138.3 114 183.5 43.2 6.5 10.2 35.4 37.5 45.3 46.8l56.8-56S341 288.9 341 261.4V114.3C341 89 316.5 32 228.7 32 140.7 32 94 87 94 136.3l73.5 6.8c16.3-49.5 54.2-49.5 54.2-49.5 40.7-.1 35.5 29.8 35.5 69.1zm0 86.8c0 80-84.2 68-84.2 17.2 0-47.2 50.5-56.7 84.2-57.8v40.6zm136 163.5c-7.7 10-70 67-174.5 67S34.2 408.5 9.7 379c-6.8-7.7 1-11.3 5.5-8.3C88.5 415.2 203 488.5 387.7 401c7.5-3.7 13.3 2 5.5 12zm39.8 2.2c-6.5 15.8-16 26.8-21.2 31-5.5 4.5-9.5 2.7-6.5-3.8s19.3-46.5 12.7-55c-6.5-8.3-37-4.3-48-3.2-10.8 1-13 2-14-.3-2.3-5.7 21.7-15.5 37.5-17.5 15.7-1.8 41-.8 46 5.7 3.7 5.1 0 27.1-6.5 43.1z" />
    </svg>
  )
}

const highlights = [
  {
    Icon: Droplets,
    title: 'From Devprayag',
    text: 'At the meeting of two sacred rivers',
  },
  {
    Icon: Flower2,
    title: 'For Puja',
    text: 'For your sacred rituals and worship',
  },
  {
    Icon: Mountain,
    title: 'Himalayan Heritage',
    text: 'Rooted in the spiritual landscape of Uttarakhand',
  },
]

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

function Brand({ footer = false }: { footer?: boolean }) {
  const { t } = useI18n()
  return (
    <a
      href="#home"
      className={footer ? 'brand footer-brand' : 'brand'}
      aria-label={t('brand.home')}
    >
      <span className="brand-symbol">
        <img
          src={footer ? img.logo512 : img.logo128}
          width={footer ? 512 : 128}
          height={footer ? 512 : 128}
          alt={t('brand.logoAlt')}
        />
      </span>
      <span className="brand-copy">
        <strong>DEVGANGA AMRIT</strong>
        <small>{t('brand.tagline')}</small>
      </span>
    </a>
  )
}

function MarketplaceButtons({ onSelect }: { onSelect: () => void }) {
  const { t } = useI18n()
  return (
    <div
      className="marketplace-buttons"
      id="marketplace-buttons-target"
      role="group"
      aria-label={t('market.groupLabel')}
    >
      {marketplaces.map(({ id, name, logoSrc }) => (
        <button
          key={id}
          type="button"
          className={`mp-btn mp-btn--${id}`}
          aria-haspopup="dialog"
          onClick={onSelect}
        >
          <span className="mp-btn__logo" aria-hidden="true">
            {id === 'amazon' ? (
              <AmazonLogo />
            ) : (
              <img src={logoSrc} alt="" width={36} height={36} decoding="async" />
            )}
          </span>
          <span className="mp-btn__divider" aria-hidden="true" />
          <span className="mp-btn__label">{t('market.buy', { name })}</span>
          <span className="mp-btn__arrow" aria-hidden="true">
            <ArrowRight size={15} strokeWidth={2} />
          </span>
        </button>
      ))}
    </div>
  )
}

function ComingSoonDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { t } = useI18n()
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
  }, [open])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const closeDialog = () => dialogRef.current?.close()

  return (
    <dialog
      ref={dialogRef}
      className="coming-soon-dialog"
      aria-labelledby="coming-soon-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog()
      }}
    >
      <div className="coming-soon-content">
        <button
          className="coming-soon-close"
          type="button"
          aria-label={t('dialog.close')}
          onClick={closeDialog}
          autoFocus
        >
          <X size={19} aria-hidden="true" />
        </button>
        <span className="coming-soon-badge">{t('dialog.badge')}</span>
        <p className="coming-soon-eyebrow">{t('dialog.eyebrow')}</p>
        <h2 id="coming-soon-title">{t('dialog.title')}</h2>
        <div className="coming-soon-copy">
          <p>{t('dialog.p1')}</p>
          <p>{t('dialog.p2')}</p>
        </div>
        <p className="coming-soon-closing">{t('dialog.closing')}</p>
        <p className="coming-soon-signature">
          {t('dialog.signature')}
          <strong>{t('dialog.team')}</strong>
        </p>
      </div>
    </dialog>
  )
}

function App() {
  const { t } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)
  const [marketplaceDialogOpen, setMarketplaceDialogOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const heroRef = useRef<HTMLElement>(null)
  const productRef = useRef<HTMLElement>(null)

  const onScrolled = useCallback((value: boolean) => setScrolled(value), [])

  useReveal()
  useScrollEffects(onScrolled)
  usePointerInteractions()
  useActiveSection(sectionIds, setActive)
  usePointerParallax(heroRef)
  usePointerParallax(productRef)

  // Lock page scroll and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* HEADER — keep its original fixed position */}

      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}${
          menuOpen ? ' is-open' : ''
        }`}
      >
        <Brand />

        <nav
          id="site-navigation"
          className={menuOpen ? 'navigation navigation-open' : 'navigation'}
          aria-label={t('nav.primaryLabel')}
        >
          {navItems.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              className={active === item.id ? 'is-active' : undefined}
              aria-current={active === item.id ? 'true' : undefined}
              style={delay(60 + i * 45)}
              onClick={closeMenu}
            >
              {([t('nav.home'), t('nav.story'), t('nav.devprayag'), t('nav.product'), t('nav.founder')])[i]}
            </a>
          ))}

          <a
            href={`${base}founder/`}
            className="nav-cta"
            style={delay(60 + navItems.length * 45)}
            onClick={closeMenu}
          >
            {t('nav.cta')} <ArrowRight size={15} />
          </a>
        </nav>

        <LanguageSwitcher onOpen={() => setMenuOpen(false)} />

        <a
          href="#marketplace-buttons-target"
          className="header-shop-button"
          aria-label={t('nav.product')}
          title={t('nav.product')}
          onClick={(event) => {
            // Use an explicit scroll so mobile browsers reliably land on the
            // marketplace buttons rather than the top of the product section.
            event.preventDefault()
            closeMenu()
            window.setTimeout(() => {
              const target = document.getElementById('marketplace-buttons-target')
              if (!target) return
              const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
              target.scrollIntoView({
                behavior: reducedMotion ? 'auto' : 'smooth',
                block: 'start',
              })
            }, 80)
          }}
        >
          <ShoppingBag size={19} strokeWidth={1.8} aria-hidden="true" />
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* OFFICIAL TRANSPARENT LOGO — in the open space below the header, before hero text */}
      <DevGangaLogoAnimation />

      <main id="main">
        {/* HERO */}

        <section className="hero" id="home" ref={heroRef} data-parallax>
          <div className="hero-glow" aria-hidden="true" />

          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow rise" style={delay(80)}>
                Inspired by the sacred confluence
              </p>

              <h1
                className="dga-hero-text-reveal"
                aria-label="DEVGANGA AMRIT"
              >
                <span className="dga-title-stage">
                  <span className="dga-title-line dga-title-line--first" aria-hidden="true">DEVGANGA</span>
                  <span className="dga-title-line dga-title-line--second" aria-hidden="true">AMRIT</span>
                </span>
              </h1>

              <p className="hero-subtitle rise" style={delay(380)}>
                A sacred connection to Devprayag
              </p>
              <p className="hero-description rise" style={delay(450)}>
                {t('hero.description')}
              </p>

              <div className="hero-actions rise" style={delay(540)}>
                <a href="#devprayag" className="btn btn-primary">
                  {t('hero.cta.origin')} <ArrowRight size={17} />
                </a>
                <a href="#story" className="btn btn-glass">
                  Our Story
                </a>
              </div>

              <p className="hero-note rise" style={delay(640)}>
                {t('hero.note.a')}
                <span aria-hidden="true"> · </span>
                {t('hero.note.b')}
              </p>
            </div>

            <div className="hero-stage rise-stage" style={delay(200)}>
              <div className="stage-tilt">
                <div className="stage-frame">
                  <img
                    className="stage-img stage-img--aerial"
                    src={img.aerial}
                    sizes="(max-width: 900px) 86vw, 520px"
                    width={864}
                    height={1536}
                    alt="Aerial view of Devprayag, Uttarakhand"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                  <div className="stage-wash" aria-hidden="true" />

                  <div className="glass stage-panel" aria-label={t('hero.panelLabel')}>
                    {highlights.map(({ Icon, title }, index) => (
                      <div className="stage-row" key={title}>
                        <span className="stage-icon" aria-hidden="true">
                          <Icon size={19} strokeWidth={1.5} />
                        </span>
                        <span>
                          <strong>{t((['highlight.1.title', 'highlight.2.title', 'highlight.3.title'] as const)[index])}</strong>
                          <small>{t((['highlight.1.text', 'highlight.2.text', 'highlight.3.text'] as const)[index])}</small>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass stage-coords" aria-hidden="true">
                  <span>
                    30°08&apos; N <i /> 78°35&apos; E
                  </span>
                  <small>DEVPRAYAG · UTTARAKHAND</small>
                </div>

                <div className="glass stage-badge" aria-hidden="true">
                  <img src={img.logo512} width={512} height={512} alt="" />
                </div>
              </div>
            </div>
          </div>

          <a
            className="scroll-indicator"
            href="#story"
            aria-label={t('hero.scrollToStory')}
          >
            <span />
          </a>
        </section>

        {/* OUR STORY */}

        <section className="story section" id="story">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <span className="section-index">{t('story.index')}</span>
            </div>

            <div className="story-grid">
              <div data-reveal style={delay(60)}>
                <p className="eyebrow">{t('story.eyebrow')}</p>
                <h2>
                  {t('story.title.a')}
                  <br />
                  <em>{t('story.title.b')}</em>
                </h2>
              </div>

              <div className="story-copy" data-reveal style={delay(160)}>
                <p>{t('story.p1')}</p>
                <p>{t('story.p2')}</p>
                <a className="link-arrow" href="#devprayag">
                  The story of our origin <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <ul className="values" aria-label="Brand values">
              <li data-reveal>
                <Mountain size={26} strokeWidth={1.25} aria-hidden="true" />
                <h3>{t('value.1.title')}</h3>
                <p>{t('value.1.text')}</p>
              </li>
              <li data-reveal style={delay(100)}>
                <Sparkles size={26} strokeWidth={1.25} aria-hidden="true" />
                <h3>{t('value.2.title')}</h3>
                <p>{t('value.2.text')}</p>
              </li>
              <li data-reveal style={delay(200)}>
                <ShieldCheck size={26} strokeWidth={1.25} aria-hidden="true" />
                <h3>{t('value.3.title')}</h3>
                <p>{t('value.3.text')}</p>
              </li>
            </ul>
          </div>
        </section>

        {/* RIVERSIDE IMAGE INTERLUDE — middle of homepage */}
        <section className="riverside-interlude" aria-label="Riverside ghats at Devprayag">
          <img
            src={img.riverside1088}
            srcSet={`${img.riverside720} 720w, ${img.riverside1088} 1088w`}
            sizes="100vw"
            width={1088}
            height={1444}
            alt="Riverside ghats and the flowing river at Devprayag"
            loading="lazy"
            decoding="async"
          />
        </section>

        {/* ABOUT */}

        <section className="about section section-tint" id="about">
          <div className="wrap about-grid">
            <div data-reveal>
              <span className="section-index">{t('about.index')}</span>
              <h2>
                {t('about.title.a')}
                <br />
                <em>{t('about.title.b')}</em>
              </h2>
              <p className="lede">{t('about.lede')}</p>
            </div>

            <aside className="glass founder-card" data-reveal style={delay(140)}>
              <img
                className="founder-avatar"
                src={img.founder}
                width={320}
                height={320}
                alt={t('founder.alt')}
                loading="lazy"
                decoding="async"
              />
              <span className="eyebrow">{t('founder.eyebrow')}</span>
              <h3>{t('founder.name')}</h3>
              <p>{t('founder.role')}</p>
              <a
                href={`${base}founder/`}
                className="btn btn-primary"
                aria-label={t('founder.cardLabel')}
              >
                Meet the Founder <ArrowRight size={16} />
              </a>
            </aside>
          </div>
        </section>

        {/* DEVPRAYAG */}

        <section className="origin section" id="devprayag">
          <div className="wrap origin-grid">
            <div className="origin-figure" data-reveal>
              <DevprayagDepthScene
                aerialSrc={img.confluence1088}
                aerialSrcSet={`${img.confluence720} 720w, ${img.confluence1088} 1088w`}
                aerialSizes="(max-width: 900px) 90vw, 560px"
                aerialAlt="Alaknanda and Bhagirathi rivers meeting at Devprayag, with the DevGanga Amrit bottle floating in the foreground"
                productSrc={img.product768}
              >
                <div className="glass origin-chip">
                  <small>{t('origin.chip.label')}</small>
                  <strong>{t('origin.chip.title')}</strong>
                </div>
              </DevprayagDepthScene>
            </div>

            <div className="origin-copy" data-reveal style={delay(120)}>
              <span className="section-index">{t('origin.index')}</span>
              <p className="eyebrow">{t('origin.eyebrow')}</p>
              <h2>
                {t('origin.title.a')}
                <br />
                <em>{t('origin.title.b')}</em>
              </h2>
              <p className="lede">{t('origin.lede')}</p>
              <a href="#product" className="btn btn-glass">
                {t('origin.cta')} <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* PRODUCT */}

        <section
          className="product section section-tint"
          id="product"
          ref={productRef}
        >
          <div className="wrap">
            <div className="product-heading" data-reveal>
              <span className="section-index">{t('product.index')}</span>
              <p className="eyebrow">{t('product.eyebrow')}</p>
              <h2>
                {t('product.title.a')}
                <br />
                <em>{t('product.title.b')}</em>
              </h2>
              <p className="lede">{t('product.lede')}</p>
            </div>

            <div className="product-stage">
              <figure className="product-frame" data-reveal>
                <img
                  src={img.product768}
                  srcSet={`${img.product768} 768w, ${img.product} 1024w`}
                  sizes="(max-width: 900px) 86vw, 460px"
                  width={1024}
                  height={1535}
                  alt={t('product.imageAlt')}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="glass product-caption">
                  <small>{t('product.caption.label')}</small>
                  <strong>{t('product.caption.title')}</strong>
                </figcaption>
              </figure>

              <div
                className="glass product-details"
                data-reveal
                style={delay(120)}
              >
                <p className="eyebrow">{t('product.collection')}</p>
                <h3>DevGanga Amrit</h3>
                <p className="product-subtitle">{t('product.subtitle')}</p>

                <p className="product-description">{t('product.description')}</p>

                <dl className="specs">
                  <div>
                    <dt>{t('spec.product.label')}</dt>
                    <dd>{t('spec.product.value')}</dd>
                  </div>
                  <div>
                    <dt>{t('spec.size.label')}</dt>
                    <dd>250 ml</dd>
                  </div>
                  <div>
                    <dt>{t('spec.use.label')}</dt>
                    <dd>{t('spec.use.value')}</dd>
                  </div>
                </dl>

                <p className="ritual-warning">
                  For religious &amp; ritual use only — not for drinking.
                </p>

                <a href="#contact" className="btn btn-primary">
                  {t('product.cta')} <ArrowRight size={16} />
                </a>

                <p className="availability-note">
                  Visual concept only. Product availability and pricing are not
                  confirmed.
                </p>
                <div className="marketplace-launch" id="marketplace-launch">
                  <p className="eyebrow">{t('market.eyebrow')}</p>
                <p className="marketplace-note">{t('market.note')}</p>
                  <MarketplaceButtons
                    onSelect={() => setMarketplaceDialogOpen(true)}
                  />
                </div>
              </div>
            </div>



            <ul className="occasions" data-reveal aria-label={t('occasions.label')}>
              {occasions.map(({ label, Icon }, index) => (
                <li key={label}>
                  <Icon size={22} strokeWidth={1.3} aria-hidden="true" />
                  <span>{t((['occasion.puja', 'occasion.abhishek', 'occasion.havan', 'occasion.tarpan', 'occasion.shraddh', 'occasion.festivals'] as const)[index])}</span>
                </li>
              ))}
            </ul>

            <figure className="brand-poster" data-reveal>
              <img
                src={img.poster}
                alt="DevGanga Amrit brand poster"
                width={1024}
                height={1536}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        {/* CLOSING */}

        <section className="closing section">
          <div className="wrap closing-inner" data-reveal>
            <p className="eyebrow">{t('closing.eyebrow')}</p>
            <h2>
              {t('closing.title.a')}
              <br />
              <em>{t('closing.title.b')}</em>
            </h2>
            <p className="lede">{t('closing.lede')}</p>
            <a href="#contact" className="btn btn-primary">
              {t('closing.cta')} <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="site-footer" id="contact">
        <div className="wrap">
          <div className="footer-main">
            <div className="footer-brandblock">
              <Brand footer />
              <p className="footer-story">{t('footer.story')}</p>
            </div>

            <nav className="footer-col" aria-label={t('footer.navLabel')}>
              <span className="eyebrow">{t('footer.explore')}</span>
              {navItems.slice(1, 5).map((item, index) => (
                <a key={item.label} href={item.href}>
                  {t((['nav.story', 'nav.devprayag', 'nav.product', 'nav.founder'] as const)[index])}
                </a>
              ))}
            </nav>

            <div className="footer-col">
              <span className="eyebrow">{t('footer.touch')}</span>
              <a href="mailto:devgangaamrit@gmail.com">
                devgangaamrit@gmail.com
              </a>
              <a href="tel:+919643345474">+91 96433 45474</a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Enquiry <ArrowRight size={14} />
              </a>
            </div>

            <nav className="footer-col footer-social" aria-label={t('footer.socialLabel')}>
              <span className="eyebrow">{t('footer.follow')}</span>
              <a
                href="https://www.instagram.com/devgangaamrit/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('footer.instagramLabel')}
              >
                <Instagram size={18} strokeWidth={1.7} aria-hidden="true" />
                <span>@devgangaamrit</span>
              </a>
              <a
                href="https://www.facebook.com/devgangaamrit/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('footer.facebookLabel')}
              >
                <Facebook size={18} strokeWidth={1.7} aria-hidden="true" />
                <span>@devgangaamrit</span>
              </a>
            </nav>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} DEVGANGA AMRIT</span>
            <span>{t('footer.inspired')}</span>
            <div className="footer-legal-links">
              <a href={`${base}?page=privacy-policy`}>{t('footer.privacy')}</a>
              <a href={`${base}?page=terms`}>{t('footer.terms')}</a>
            </div>
            <a href="#home">{t('footer.top')}</a>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('whatsapp.fabLabel')}
        className="glass floating-whatsapp"
      >
        <MessageCircle size={21} />
        <span>{t('whatsapp.fab')}</span>
      </a>

      <ComingSoonDialog
        open={marketplaceDialogOpen}
        onClose={() => setMarketplaceDialogOpen(false)}
      />
    </>
  )
}

export default App
