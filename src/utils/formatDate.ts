import type { Language } from '../hooks/useLanguage'

export interface DateParts {
  weekday: string
  day: string
  month: string
  year: string
}

export function getDateParts(isoDate: string, language: Language): DateParts {
  const locale = language === 'te' ? 'te-IN' : 'en-GB'
  // Noon India time: safely inside the day whatever the visitor's time zone is
  const date = new Date(`${isoDate}T12:00:00+05:30`)
  const parts = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).formatToParts(date)

  const pick = (type: string): string => parts.find((part) => part.type === type)?.value ?? ''
  return {
    weekday: pick('weekday'),
    day: pick('day'),
    month: pick('month'),
    year: pick('year'),
  }
}