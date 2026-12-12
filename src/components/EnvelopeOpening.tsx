import { useEffect, useRef, useState } from 'react'
import { weddingConfig } from '../data/weddingConfig'
import { uiText } from '../data/uiText'
import type { Language } from '../hooks/useLanguage'

interface Props {
  language: Language
  onFinish: () => void
}

// Falling petals: fixed values so the pattern never changes between visits
const PETALS = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 9 + ((i * 5) % 7),
  duration: 11 + ((i * 3) % 7),
  delay: -((i * 2.3) % 13),
  drift: ((i * 29) % 60) - 30,
  hue: i % 3,
}))

type Phase = 'idle' | 'opening' | 'leaving'

// Timings in milliseconds (keep in sync with opening.css)
const LEAVE_AT = 2000
const FINISH_AT = 2650

export default function EnvelopeOpening({ language, onFinish }: Props) {
  const [phase, setPhase] = useState<Phase>('idle')
  const timers = useRef<number[]>([])
  const openButton = useRef<HTMLButtonElement>(null)
  const finished = useRef(false)

  const { english, telugu } = weddingConfig.languages
  const heading = language === 'te' ? telugu.invitationHeading : english.invitationHeading
  const tagline = language === 'te' ? telugu.tagline : english.tagline
  const text = uiText[language]

  // Two-letter monogram for the wax seal; falls back to the plain cross if not set up properly
  const monogram = weddingConfig.design.monogram
  const letters = language === 'te' ? monogram?.telugu : monogram?.latin
  const showMonogram =
    !!monogram?.enabled &&
    Array.isArray(letters) &&
    letters.length === 2 &&
    letters.every((letter) => typeof letter === 'string' && letter.trim().length > 0)

  function clearTimers() {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
  }

  function finish() {
    if (finished.current) return
    finished.current = true
    clearTimers()
    onFinish()
  }

  function open() {
    if (phase !== 'idle') return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      finish()
      return
    }
    setPhase('opening')
    timers.current.push(window.setTimeout(() => setPhase('leaving'), LEAVE_AT))
    timers.current.push(window.setTimeout(finish, FINISH_AT))
  }

  // Put keyboard focus on the main button, and let Esc skip the animation
  useEffect(() => {
    openButton.current?.focus()
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') finish()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      clearTimers()
    }
    // eslint-disable-next-line
  }, [])

  return (
    <div className={`opening opening--${phase}`} lang={language === 'te' ? 'te' : 'en'}>
      <div className="opening__fx" aria-hidden="true">
        <div className="opening__glow" />
        {PETALS.map((petal, index) => (
          <span
            key={index}
            className={`petal petal--${petal.hue}`}
            style={
              {
                left: `${petal.left}%`,
                width: `${petal.size}px`,
                height: `${petal.size * 1.4}px`,
                animationDuration: `${petal.duration}s`,
                animationDelay: `${petal.delay}s`,
                '--drift': `${petal.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <div className="opening__stage">
        <header className="opening__header">
          <h2>{heading}</h2>
          <p className="opening__tagline">{tagline}</p>
        </header>

        <div className="envelope" role="img" aria-label={text.envelopeLabel}>
          <div className="envelope__back" />

          <div className="envelope__card">
            <svg className="envelope__card-cross" viewBox="0 0 40 40" aria-hidden="true">
              <path
                d="M20 6 V34 M11 15 H29"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <p className="eyebrow">{text.youAreInvited}</p>
          </div>

          <div className="envelope__front" />

          <svg
            className="envelope__lines"
            viewBox="0 0 100 75"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points="0,0 50,42 100,0"
              fill="none"
              stroke="#c6a66b"
              strokeWidth="0.6"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="envelope__flap" />

          <svg className="envelope__seal" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <radialGradient id="waxGradient" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#3f5c4c" />
                <stop offset="100%" stopColor="#1d3026" />
              </radialGradient>
            </defs>
            <path
              d="M50 3 C63 3 70 8 80 13 C90 20 97 33 96 48 C97 63 90 78 78 87 C66 96 52 97 40 95 C26 92 12 82 7 66 C2 52 4 36 12 24 C21 11 35 3 50 3 Z"
              fill="url(#waxGradient)"
            />
            <circle cx="50" cy="50" r="34" fill="none" stroke="#c6a66b" strokeWidth="1.6" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="#c6a66b" strokeWidth="0.6" opacity="0.7" />
            {showMonogram && letters ? (
              <g fill="#e6cf9c" textAnchor="middle" className="seal__monogram">
                <text x="38" y="54" fontSize={language === 'te' ? 24 : 28}>
                  {letters[0]}
                </text>
                <text x="62" y="54" fontSize={language === 'te' ? 24 : 28}>
                  {letters[1]}
                </text>
                <path d="M50 33 V55" stroke="#d9bf8a" strokeWidth="0.8" />
                <path
                  d="M50 61 V72 M46 65 H54"
                  fill="none"
                  stroke="#d9bf8a"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <path
                d="M50 28 V72 M34 43 H66"
                fill="none"
                stroke="#d9bf8a"
                strokeWidth="5"
                strokeLinecap="round"
              />
            )}
          </svg>
        </div>

        <div className="opening__actions">
          <button
            ref={openButton}
            type="button"
            className="btn"
            onClick={open}
            disabled={phase !== 'idle'}
          >
            {text.openInvitation}
          </button>
          <button type="button" className="opening__skip" onClick={finish}>
            {text.skip}
          </button>
        </div>
      </div>
    </div>
  )
}