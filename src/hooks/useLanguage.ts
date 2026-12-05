import { useCallback, useEffect, useState } from 'react'
import { weddingConfig } from '../data/weddingConfig'

export type Language = 'en' | 'te'

const STORAGE_KEY = 'undekoti-language'

function isLanguage(value: unknown): value is Language {
  return (
    (value === 'en' || value === 'te') &&
    weddingConfig.languages.available.includes(value)
  )
}

/** Order of priority: link (?lang=te), then saved choice, then nothing chosen yet. */
function readInitialLanguage(): Language | null {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (isLanguage(fromUrl)) return fromUrl
  } catch {
    // Reading the address failed: fall through to the next option.
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isLanguage(stored)) return stored
  } catch {
    // Browser storage can be blocked (private mode): the site still works.
  }
  return null
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Language | null>(readInitialLanguage)

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore: the choice just will not be remembered next visit.
    }
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('lang', next)
      window.history.replaceState(null, '', url)
    } catch {
      // Ignore: the address bar simply will not show the language.
    }
    window.scrollTo({ top: 0 })
  }, [])

  // Keep the page's language and title in sync, which helps screen readers and search engines.
  useEffect(() => {
    const { english, telugu } = weddingConfig.languages
    document.documentElement.lang = language ?? 'en'
    document.title =
      language === 'te'
        ? `${telugu.invitationHeading} | ${telugu.tagline}`
        : `${english.invitationHeading} | ${english.tagline}`
  }, [language])

  return { language, setLanguage }
}