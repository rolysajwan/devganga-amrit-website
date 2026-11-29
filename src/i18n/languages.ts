export type Lang = 'en' | 'hi' | 'bn' | 'mr' | 'ta'

export type LanguageInfo = {
  code: Lang
  /** Compact label shown on the header button. */
  short: string
  /** Name of the language in its own script, shown in the menu. */
  native: string
  /** Value for <html lang>. */
  htmlLang: string
}

export const DEFAULT_LANG: Lang = 'en'

export const LANGUAGE_LIST: readonly LanguageInfo[] = [
  { code: 'en', short: 'EN', native: 'English', htmlLang: 'en' },
  { code: 'hi', short: 'HI', native: 'हिन्दी', htmlLang: 'hi' },
  { code: 'bn', short: 'বাংলা', native: 'বাংলা', htmlLang: 'bn' },
  { code: 'mr', short: 'मराठी', native: 'मराठी', htmlLang: 'mr' },
  { code: 'ta', short: 'தமிழ்', native: 'தமிழ்', htmlLang: 'ta' },
]

export const LANGUAGES = Object.fromEntries(
  LANGUAGE_LIST.map((language) => [language.code, language]),
) as Record<Lang, LanguageInfo>

export function isLang(value: unknown): value is Lang {
  return (
    typeof value === 'string' &&
    LANGUAGE_LIST.some((language) => language.code === value)
  )
}
