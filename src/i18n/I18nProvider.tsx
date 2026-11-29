
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { DEFAULT_LANG, LANGUAGES, isLang, type Lang } from './languages'
import { messages, type MessageKey } from './messages'

const STORAGE_KEY = 'devganga-amrit:lang'

type Params = Record<string, string | number>

type I18nContextValue = {
  lang: Lang
  setLang: (next: Lang) => void
  t: (key: MessageKey, params?: Params) => string
}

/** Saved preference, or null if missing / invalid / storage unavailable. */
function readStoredLang(): Lang | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return isLang(value) ? value : null
  } catch {
    return null
  }
}

/**
 * First-visit default only: the first supported language in the browser's own
 * language list. It is never written to storage, so it never overrides a
 * choice the customer makes later. Location is not used.
 */
function detectBrowserLang(): Lang {
  const preferred =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language]
  for (const entry of preferred) {
    const code = entry?.toLowerCase().split('-')[0]
    if (isLang(code)) return code
  }
  return DEFAULT_LANG
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(
    () => readStoredLang() ?? detectBrowserLang(),
  )

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage blocked (private mode etc.): the choice still applies for
      // this visit.
    }
  }, [])

  // Keep <html lang> in sync for screen readers, hyphenation and fonts.
  useEffect(() => {
    document.documentElement.lang = LANGUAGES[lang].htmlLang
  }, [lang])

  // Follow a language change made in another tab.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isLang(event.newValue)) {
        setLangState(event.newValue)
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const t = useCallback(
    (key: MessageKey, params?: Params) => {
      let text = messages[lang][key]
      if (!text) {
        if (import.meta.env.DEV) {
          console.warn(`[i18n] Missing "${key}" for "${lang}"`)
        }
        text = messages[DEFAULT_LANG][key] ?? key
      }
      if (params) {
        for (const [name, value] of Object.entries(params)) {
          text = text.split(`{${name}}`).join(String(value))
        }
      }
      return text
    },
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext)
  if (!context) throw new Error('useI18n must be used inside <I18nProvider>')
  return context
}
