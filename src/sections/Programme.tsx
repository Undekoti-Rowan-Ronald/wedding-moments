import ProgrammeSheet from '../components/ProgrammeSheet'
import Reveal from '../components/Reveal'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import { getVisibleActivities, textOrNull } from '../utils/programme'
import '../styles/extras.css'
import '../styles/programme.css'
import '../styles/sections.css'

// Telugu wording is a DRAFT: it needs family review before publishing.
const labels = {
  en: { heading: 'The Celebration Programme' },
  te: { heading: 'వేడుక కార్యక్రమం' },
} as const

export default function Programme({ language }: { language: Language }) {
  const { programme } = weddingConfig
  const isTelugu = language === 'te'

  // Switch-off rules: the whole section, then each programme on its own
  if (!programme || !programme.enabled) return null
  const showCeremony = programme.ceremony?.enabled === true
  const showReception = programme.reception?.enabled === true
  if (!showCeremony && !showReception) return null

  const teluguSubtitle = textOrNull(programme.teluguSubtitle)
  const subtitle = isTelugu && teluguSubtitle ? teluguSubtitle : textOrNull(programme.subtitle)

  return (
    <section className="section programme" aria-labelledby="programme-heading">
      <div className="container text-center">
        <Reveal>
          <h2 id="programme-heading" className="eyebrow">
            {labels[language].heading}
          </h2>
          <hr className="gold-rule" />
          {subtitle && <p className="extras__text">{subtitle}</p>}
        </Reveal>

        {showCeremony && (
          <ProgrammeSheet
            language={language}
            kind="ceremony"
            activities={getVisibleActivities(programme.ceremony)}
          />
        )}
        {showReception && (
          <ProgrammeSheet
            language={language}
            kind="reception"
            activities={getVisibleActivities(programme.reception)}
          />
        )}
      </div>
    </section>
  )
}