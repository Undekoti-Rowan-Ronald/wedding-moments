import { ChurchLineArt, FloralDivider } from '../components/Illustrations'
import { uiText } from '../data/uiText'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import { getDateParts } from '../utils/formatDate'
import '../styles/hero.css'

export default function Hero({ language }: { language: Language }) {
  const { project, couple, events, languages } = weddingConfig
  const text = uiText[language]
  const isTelugu = language === 'te'
  const copy = isTelugu ? languages.telugu : languages.english
  const date = getDateParts(project.date, language)

  // In Telugu, use the Telugu spelling when one is supplied; otherwise fall back to English
  const brideName = (isTelugu && couple.bride.teluguName) || couple.bride.displayName
  const groomName = (isTelugu && couple.groom.teluguName) || couple.groom.displayName
  const brideLang = isTelugu && couple.bride.teluguName ? 'te' : 'en'
  const groomLang = isTelugu && couple.groom.teluguName ? 'te' : 'en'

  // Delay between each element appearing: --i multiplied by 140ms in the CSS
  const step = (index: number) => ({ '--i': index }) as React.CSSProperties

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__frame" aria-hidden="true" />

      <div className="hero__inner">
        <p className="eyebrow" data-reveal style={step(0)}>
          {text.weddingInvitation}
        </p>

        <ChurchLineArt className="hero__art" />

        <h1 id="hero-title" className="hero__title" data-reveal style={step(2)}>
          {copy.invitationHeading}
        </h1>
        <p className="hero__tagline" data-reveal style={step(3)}>
          {copy.tagline}
        </p>

        <FloralDivider className="hero__divider" />

        <div className="hero__names" data-reveal style={step(5)}>
          <p className="hero__name" lang={brideLang}>
            {brideName}
          </p>
          <p className="hero__with">{text.with}</p>
          <p className="hero__name" lang={groomLang}>
            {groomName}
          </p>
        </div>

        <div className="hero__details" data-reveal style={step(7)}>
          <p className="hero__weekday">{date.weekday}</p>
          <p className="hero__date">
            {date.day} {date.month} {date.year}
          </p>
          <p className="hero__venue">{events.ceremony.venueName}</p>
        </div>
      </div>
    </section>
  )
}