import type { Language } from '../hooks/useLanguage'

export interface Localized {
  text: string
  lang: 'en' | 'te'
}

/**
 * On the Telugu page, use the Telugu text when the config has one.
 * If it is empty, the English text is shown instead (and marked as English for screen readers).
 */
export function localized(language: Language, english: string, telugu?: string | null): Localized {
  const teluguText = typeof telugu === 'string' ? telugu.trim() : ''
  if (language === 'te' && teluguText.length > 0) return { text: teluguText, lang: 'te' }
  return { text: english, lang: 'en' }
}

/** Same idea for optional values (such as a qualification) that may be empty in both languages. */
export function localizedOptional(
  language: Language,
  english?: string | null,
  telugu?: string | null,
): Localized | null {
  const englishText = typeof english === 'string' ? english.trim() : ''
  if (englishText.length === 0) return null
  return localized(language, englishText, telugu)
}
