import { en } from './en'
import { hi } from './hi'
import { bn } from './bn'
import { mr } from './mr'
import { ta } from './ta'
import type { Lang } from './languages'
import type { Messages } from './types'

export type { MessageKey, Messages } from './types'

export const messages: Record<Lang, Messages> = { en, hi, bn, mr, ta }
