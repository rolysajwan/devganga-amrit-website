import type { en } from './en'

/** Every translation key. English is the source of truth. */
export type MessageKey = keyof typeof en

/**
 * Each language file is typed as `Messages`, so TypeScript fails the build if
 * a key is missing or misspelled in any language.
 */
export type Messages = Record<MessageKey, string>
