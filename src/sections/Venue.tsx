import Reveal from '../components/Reveal'
import { uiText } from '../data/uiText'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import { buildIcs, downloadIcs } from '../utils/calendar'
import { getDateParts } from '../utils/formatDate'
import { formatClockTime } from '../utils/formatTime'
import { localized } from '../utils/localize'
import '../styles/sections.css'
import '../styles/venue.css'

interface Props {
  language: Language
  kind: 'ceremony' | 'reception'
}

export default function Venue({ language, kind }: Props) {
  const { events, features, project, languages } = weddingConfig
  const event = events[kind]
  const text = uiText[language]
  const isTelugu = language === 'te'

  const date = getDateParts(event.date, language)
  const pendingLabel = isTelugu ? languages.telugu.pendingTimeLabel : languages.english.pendingTimeLabel
  const timeKnown = event.time !== null
  const heading = kind === 'ceremony' ? text.theCeremony : text.theReception

  // Telugu page: Telugu venue name and address when supplied, otherwise English
  const venueName = localized(language, event.venueName, event.teluguVenueName)
  const address = localized(language, event.address, event.teluguAddress)

  // The calendar button needs a real time and, if the config asks for it, a CONFIRMED status
  const calendar = features.calendarLinks
  const canAddToCalendar =
    calendar.enabled &&
    timeKnown &&
    (!calendar.requireConfirmedEventTime || event.timeStatus === 'CONFIRMED')

  function handleCalendar() {
    if (!event.time) return
    const ics = buildIcs({
      uid: `${kind}-${event.date}@the-undekoti-wedding`,
      title: `${project.title}: ${event.name}`,
      description: `${project.title}. ${project.tagline}`,
      location: `${event.venueName}, ${event.address}`,
      date: event.date,
      time: event.time,
      timeZone: project.timeZone,
    })
    if (ics) downloadIcs(`undekoti-wedding-${kind}.ics`, ics)
  }

  return (
    <section
      className={`section venue ${kind === 'reception' ? 'venue--alt' : ''}`}
      aria-labelledby={`${kind}-heading`}
    >
      <div className="container text-center">
        <Reveal>
          <h2 id={`${kind}-heading`} className="eyebrow">
            {heading}
          </h2>
          <hr className="gold-rule" />
        </Reveal>

        <Reveal delay={150}>
          <div className="venue__card">
            <h3 className="venue__name" lang={venueName.lang}>
              {venueName.text}
            </h3>

            <div className="venue__rows">
              <div>
                <p className="venue__label">{text.dateLabel}</p>
                <p className="venue__value">
                  {date.weekday}, {date.day} {date.month} {date.year}
                </p>
              </div>

              <div>
                <p className="venue__label">{text.timeLabel}</p>
                <p className={`venue__value ${timeKnown ? '' : 'venue__value--pending'}`}>
                  {timeKnown ? formatClockTime(event.time as string, language) : pendingLabel}
                </p>
              </div>

              <div>
                <p className="venue__label">{text.venueLabel}</p>
                <address className="venue__value venue__value--address" lang={address.lang}>
                  {address.text}
                </address>
              </div>
            </div>

            <div className="venue__actions">
              <a
                className="btn"
                href={event.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${text.getDirections}: ${venueName.text}`}
              >
                <svg className="btn__icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                {text.getDirections}
              </a>

              {canAddToCalendar && (
                <button type="button" className="btn btn--ghost" onClick={handleCalendar}>
                  {text.addToCalendar}
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
