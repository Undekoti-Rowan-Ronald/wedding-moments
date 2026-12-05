import type { Language } from '../hooks/useLanguage'

/** Turns "10:30" into "10:30 AM". Uses a fixed reference date, so the visitor's time zone cannot change it. */
export function formatClockTime(time: string, language: Language): string {
  const [hour, minute] = time.split(':').map(Number)
  const date = new Date(Date.UTC(2000, 0, 1, hour, minute))
  return new Intl.DateTimeFormat(language === 'te' ? 'te-IN' : 'en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  }).format(date)
}