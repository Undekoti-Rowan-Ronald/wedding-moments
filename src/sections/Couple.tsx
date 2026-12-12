import type { ReactNode } from 'react'
import Reveal from '../components/Reveal'
import { uiText } from '../data/uiText'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import { localized, localizedOptional } from '../utils/localize'
import type { Localized } from '../utils/localize'
import '../styles/couple.css'
import '../styles/sections.css'

interface PersonProps {
  role: string
  name: Localized
  details: Localized[]
}

function Person({ role, name, details }: PersonProps): ReactNode {
  return (
    <div className="couple-person">
      <p className="couple-person__role">{role}</p>
      <h3 className="couple-person__name" lang={name.lang}>
        {name.text}
      </h3>
      {details.length > 0 && <hr className="couple-person__rule" />}
      {details.map((line) => (
        <p key={line.text} className="couple-person__detail" lang={line.lang}>
          {line.text}
        </p>
      ))}
    </div>
  )
}

/** Joins two optional pieces such as "Dental Doctor" + "MDS". Returns null when both are empty. */
function join(parts: (Localized | null)[], separator: string): Localized | null {
  const present = parts.filter((part): part is Localized => part !== null)
  if (present.length === 0) return null
  return {
    text: present.map((part) => part.text).join(separator),
    lang: present.every((part) => part.lang === 'te') ? 'te' : 'en',
  }
}

export default function Couple({ language }: { language: Language }) {
  const { bride, groom } = weddingConfig.couple
  const text = uiText[language]

  const brideName = localized(language, bride.displayName, bride.teluguName)
  const groomName = localized(language, groom.displayName, groom.teluguName)

  // Only values that exist in the config are shown. Nothing is invented.
  const brideLine = join(
    [
      localizedOptional(language, bride.qualification, bride.teluguQualification),
      localizedOptional(language, bride.profession, bride.teluguProfession),
    ],
    ' · ',
  )
  const groomQualification = localizedOptional(language, groom.qualification, groom.teluguQualification)
  const groomWork = join(
    [
      localizedOptional(language, groom.designation, groom.teluguDesignation),
      localizedOptional(language, groom.organization, groom.teluguOrganization),
    ],
    ', ',
  )

  const brideDetails = brideLine ? [brideLine] : []
  const groomDetails = [groomQualification, groomWork].filter((line): line is Localized => line !== null)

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
            <Person role={text.theBride} name={brideName} details={brideDetails} />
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
            <Person role={text.theGroom} name={groomName} details={groomDetails} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
