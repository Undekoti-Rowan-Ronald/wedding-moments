import type { ReactNode } from 'react'
import Reveal from '../components/Reveal'
import { uiText } from '../data/uiText'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import '../styles/couple.css'
import '../styles/sections.css'

interface PersonProps {
  role: string
  name: string
  nameLang: 'en' | 'te'
  details: string[]
}

function Person({ role, name, nameLang, details }: PersonProps): ReactNode {
  return (
    <div className="couple-person">
      <p className="couple-person__role">{role}</p>
      <h3 className="couple-person__name" lang={nameLang}>
        {name}
      </h3>
      {details.length > 0 && <hr className="couple-person__rule" />}
      {details.map((line) => (
        <p key={line} className="couple-person__detail" lang="en">
          {line}
        </p>
      ))}
    </div>
  )
}

export default function Couple({ language }: { language: Language }) {
  const { bride, groom } = weddingConfig.couple
  const text = uiText[language]
  const isTelugu = language === 'te'

  const brideName = (isTelugu && bride.teluguName) || bride.displayName
  const groomName = (isTelugu && groom.teluguName) || groom.displayName
  const brideLang = isTelugu && bride.teluguName ? 'te' : 'en'
  const groomLang = isTelugu && groom.teluguName ? 'te' : 'en'

  // Only values that exist in the config are shown. Nothing is invented.
  const brideDetails = [[bride.qualification, bride.profession].filter(Boolean).join(' · ')].filter(Boolean)
  const groomDetails = [
    groom.qualification ?? '',
    [groom.designation, groom.organization].filter(Boolean).join(', '),
  ].filter(Boolean)

  return (
    <section className="section couple" aria-labelledby="couple-heading">
      <div className="container text-center">
        <Reveal>
          <h2 id="couple-heading" className="eyebrow">
            {text.theCouple}
          </h2>
          <hr className="gold-rule" />
        </Reveal>

        <div className="couple__grid">
          <Reveal delay={100}>
            <Person role={text.theBride} name={brideName} nameLang={brideLang} details={brideDetails} />
          </Reveal>

          <Reveal delay={200}>
            <svg className="couple__cross" viewBox="0 0 40 40" aria-hidden="true">
              <path
                d="M20 6 V34 M11 15 H29"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </Reveal>

          <Reveal delay={300}>
            <Person role={text.theGroom} name={groomName} nameLang={groomLang} details={groomDetails} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}