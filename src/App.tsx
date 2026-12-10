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
  ShoppingCart,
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
import LanguageSwitcher from './LanguageSwitcher'
import './StoryFigure.css'
import { useI18n } from './i18n/I18nProvider'
import type { MessageKey } from './i18n/messages'

const base = import.meta.env.BASE_URL

const navItems: { labelKey: MessageKey; href: string; id: string }[] = [
  { labelKey: 'nav.home', href: '#home', id: 'home' },
  { labelKey: 'nav.story', href: '#story', id: 'story' },
  { labelKey: 'nav.devprayag', href: '#devprayag', id: 'devprayag' },
  { labelKey: 'nav.product', href: '#product', id: 'product' },
  { labelKey: 'nav.founder', href: `${base}founder/`, id: '' },
]

const sectionIds = navItems.filter((item) => item.id).map((item) => item.id)

const whatsappLink = (message: string) =>
  `https://wa.me/919643345474?text=${encodeURIComponent(message)}`

const img = {
  logo128: `${base}images/logo-128.png`,
  logo512: `${base}images/logo-512.png`,
  product: `${base}images/product-bottle.webp`,
  product768: `${base}images/product-bottle-768.webp`,
  poster: `${base}images/devganga-amrit-poster.png`,
  aerial: `${base}images/devprayag-aerial.webp`,
  confluence1088: `${base}images/devprayag-confluence-1088.webp`,
  confluence720: `${base}images/devprayag-confluence-720.webp`,
  ghat1088: `${base}images/riverside-ghat-1088.webp`,
  ghat720: `${base}images/riverside-ghat-720.webp`,
  founder: `${base}images/founder-thumb.webp`,
}

const occasions: { labelKey: MessageKey; Icon: typeof Flower2 }[] = [
  { labelKey: 'occasion.puja', Icon: Flower2 },
  { labelKey: 'occasion.abhishek', Icon: Droplets },
  { labelKey: 'occasion.havan', Icon: Flame },
  { labelKey: 'occasion.tarpan', Icon: Hand },
  { labelKey: 'occasion.shraddh', Icon: Landmark },
  { labelKey: 'occasion.festivals', Icon: Sparkles },
]

type Marketplace = 'amazon' | 'flipkart' | 'meesho'

const marketplaces: { id: Marketplace; name: string; logoSrc?: string }[] = [
  { id: 'amazon', name: 'Amazon' },
  {
    id: 'flipkart',
    name: 'Flipkart',
    logoSrc: `${base}images/marketplaces/flipkart.png`,
  },
  {
    id: 'meesho',
    name: 'Meesho',
    logoSrc: `${base}images/marketplaces/meesho.png`,
  },
]

function AmazonLogo() {
  return (
    <svg
      viewBox="0 0 448 512"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M257.2 162.7c-48.7 1.8-169.5 15.5-169.5 117.5 0 109.5 138.3 114 183.5 43.2 6.5 10.2 35.4 37.5 45.3 46.8l56.8-56S341 288.9 341 261.4V114.3C341 89 316.5 32 228.7 32 140.7 32 94 87 94 136.3l73.5 6.8c16.3-49.5 54.2-49.5 54.2-49.5 40.7-.1 35.5 29.8 35.5 69.1zm0 86.8c0 80-84.2 68-84.2 17.2 0-47.2 50.5-56.7 84.2-57.8v40.6zm136 163.5c-7.7 10-70 67-174.5 67S34.2 408.5 9.7 379c-6.8-7.7 1-11.3 5.5-8.3C88.5 415.2 203 488.5 387.7 401c7.5-3.7 13.3 2 5.5 12zm39.8 2.2c-6.5 15.8-16 26.8-21.2 31-5.5 4.5-9.5 2.7-6.5-3.8s19.3-46.5 12.7-55c-6.5-8.3-37-4.3-48-3.2-10.8 1-13 2-14-.3-2.3-5.7 21.7-15.5 37.5-17.5 15.7-1.8 41-.8 46 5.7 3.7 5.1 0 27.1-6.5 43.1z" />
    </svg>
  )
}

const highlights: {
  Icon: typeof Flower2
  titleKey: MessageKey
  textKey: MessageKey
}[] = [
  { Icon: Droplets, titleKey: 'highlight.1.title', textKey: 'highlight.1.text' },
  { Icon: Flower2, titleKey: 'highlight.2.title', textKey: 'highlight.2.text' },
  { Icon: Mountain, titleKey: 'highlight.3.title', textKey: 'highlight.3.text' },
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
              <img
                src={logoSrc}
                alt=""
                width={36}
                height={36}
                decoding="async"
              />
            )}
          </span>
          <span className="mp-btn__divider" aria-hidden="true" />
          <span className="mp-btn__label">
            {t('market.buy', { name })}
          </span>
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

    const previousOverflow =