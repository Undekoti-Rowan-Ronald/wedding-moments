import Reveal from '../components/Reveal'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import '../styles/extras.css'
import '../styles/games.css'
import '../styles/sections.css'
import MemoryMatch from './MemoryMatch'
import WordSearch from './WordSearch'

// Telugu wording is a DRAFT: it needs family review before publishing.
const labels = {
  en: {
    heading: 'Wedding Activities',
    intro: 'A little fun for guests of all ages.',
  },
  te: {
    heading: 'వేడుక ఆటలు',
    intro: 'అన్ని వయసుల అతిథుల కోసం కొద్దిపాటి వినోదం.',
  },
} as const

export default function Activities({ language }: { language: Language }) {
  const { games } = weddingConfig.features
  const label = labels[language]

  // The whole section disappears when both games are switched off
  if (!games.wordSearch.enabled && !games.memoryMatch.enabled) return null

  return (
    <section className="section activities" aria-labelledby="activities-heading">
      <div className="container text-center">
        <Reveal>
          <h2 id="activities-heading" className="eyebrow">
            {label.heading}
          </h2>
          <hr className="gold-rule" />
          <p className="extras__text">{label.intro}</p>
        </Reveal>

        <WordSearch language={language} />
        <MemoryMatch language={language} />
      </div>
    </section>
  )
}