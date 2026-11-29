import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { useI18n } from './i18n/I18nProvider'
import { LANGUAGES, LANGUAGE_LIST, type Lang } from './i18n/languages'
import './LanguageSwitcher.css'

/**
 * Compact language menu for the header (menu-button pattern): the button shows
 * the current language; the menu lists all five in their own scripts.
 * Keys: Enter/Space/ArrowDown open; ArrowUp/Down/Home/End move; Escape closes
 * and returns focus to the button; Tab or an outside click closes.
 */
export default function LanguageSwitcher({ onOpen }: { onOpen?: () => void }) {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const focusIndex = useRef(0)
  const menuId = useId()
  const current = LANGUAGES[lang]
  const count = LANGUAGE_LIST.length

  const openMenu = (index: number) => {
    focusIndex.current = index
    setOpen(true)
    onOpen?.()
  }

  const closeMenu = (returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) buttonRef.current?.focus()
  }

  useEffect(() => {
    if (open) itemRefs.current[focusIndex.current]?.focus()
  }, [open])

  // Close on outside pointer press.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const currentIndex = LANGUAGE_LIST.findIndex((item) => item.code === lang)

  const select = (code: Lang) => {
    if (code !== lang) {
      setLang(code)
      setAnnouncement(
        // The announcement is read in the newly selected language's name.
        `${LANGUAGES[code].native}`,
      )
    }
    closeMenu(true)
  }

  const onButtonKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      openMenu(currentIndex)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      openMenu(currentIndex)
    }
  }

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const active = itemRefs.current.findIndex(
      (node) => node === document.activeElement,
    )
    const move = (index: number) => {
      event.preventDefault()
      itemRefs.current[(index + count) % count]?.focus()
    }
    switch (event.key) {
      case 'ArrowDown':
        move(active + 1)
        break
      case 'ArrowUp':
        move(active - 1)
        break
      case 'Home':
        move(0)
        break
      case 'End':
        move(count - 1)
        break
      case 'Escape':
        event.preventDefault()
        event.stopPropagation()
        closeMenu(true)
        break
      case 'Tab':
        setOpen(false)
        break
    }
  }

  return (
    <div className="lang-switch" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="lang-switch__button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`${t('lang.change')}: ${current.native}`}
        onClick={() => (open ? closeMenu(false) : openMenu(currentIndex))}
        onKeyDown={onButtonKeyDown}
      >
        <Globe size={16} strokeWidth={1.6} aria-hidden="true" />
        <span className="lang-switch__current" aria-hidden="true">
          {current.short}
        </span>
        <ChevronDown
          className="lang-switch__chevron"
          size={14}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={menuId}
          className="lang-switch__menu"
          role="menu"
          aria-label={t('lang.label')}
          onKeyDown={onMenuKeyDown}
        >
          {LANGUAGE_LIST.map((item, index) => {
            const selected = item.code === lang
            return (
              <button
                key={item.code}
                ref={(node) => {
                  itemRefs.current[index] = node
                }}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                lang={item.htmlLang}
                tabIndex={-1}
                className="lang-switch__item"
                onClick={() => select(item.code)}
              >
                <span>{item.native}</span>
                {selected && <Check size={16} strokeWidth={2} aria-hidden="true" />}
              </button>
            )
          })}
        </div>
      )}

      <span className="lang-switch__status" role="status" aria-live="polite">
        {announcement
          ? t('lang.changed', { language: announcement })
          : ''}
      </span>
    </div>
  )
}
