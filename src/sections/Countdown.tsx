import Reveal from '../components/Reveal'
import { uiText } from '../data/uiText'
import { weddingConfig } from '../data/weddingConfig'
import { useCountdown } from '../hooks/useCountdown'
import type { Language } from '../hooks/useLanguage'
import { splitDuration, zonedTimeToUtcMs } from '../utils/countdown'
import { getDateParts } from '../utils/formatDate'
import '../styles/countdown.css'
import '../styles/sections.css'

const config = weddingConfig.countdown
const TARGET_MS = zonedTimeToUtcMs(config.targetDate, config.targetTime, config.timeZone)

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export default function Countdown({ language }: { language: Language }) {
  const remaining = useCountdown(TARGET_MS)
  const text = uiText[language]

  // Hidden when switched off in the config, or when the date/time in the config is invalid
  if (!config.enabled || Number.isNaN(TARGET_MS)) return null

  const isDone = remaining <= 0
  const time = splitDuration(remaining)
  const date = getDateParts(config.targetDate, language)

  const doneMessage = language === 'te' ? text.countdownDone : config.completionMessage

  const units = [
    { show: config.showDays, value: pad(time.days), label: text.days },
    { show: config.showHours, value: pad(time.hours), label: text.hours },
    { show: config.showMinutes, value: pad(time.minutes), label: text.minutes },
    { show: config.showSeconds, value: pad(time.seconds), label: text.seconds },
  ].filter((unit) => unit.show)

  return (
    <section className="section countdown" aria-labelledby="countdown-heading">
      <div className="container text-center">
        <Reveal>
          <h2 id="countdown-heading" className="eyebrow">
            {text.countdownLabel}
          </h2>
          <hr className="gold-rule" />
          <p className="countdown__target">
            {text.countingDownTo} {date.day} {date.month} {date.year}
          </p>
        </Reveal>

        {isDone ? (
          <Reveal delay={150}>
            <p className="countdown__done">{doneMessage}</p>
          </Reveal>
        ) : (
          <Reveal delay={150}>
            {/* Screen readers get one calm sentence instead of a number changing every second */}
            <p className="sr-only">
              {time.days} {text.daysToGo}
            </p>
            <div className="countdown__grid" aria-hidden="true">
              {units.map((unit) => (
                <div className="countdown__unit" key={unit.label}>
                  <span className="countdown__number">{unit.value}</span>
                  <span className="countdown__unit-label">{unit.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        )}

        {import.meta.env.DEV && config.targetTimeStatus.startsWith('PROVISIONAL') && (
          <p className="dev-note" lang="en">
            Development note (visitors do not see this): the countdown targets {config.targetTime}{' '}
            {config.timeZone} on {config.targetDate} until the ceremony time is confirmed. To fix
            it later, set countdown.targetTime in wedding.config.json and change
            countdown.targetTimeStatus to "CONFIRMED".
          </p>
        )}
      </div>
    </section>
  )
}