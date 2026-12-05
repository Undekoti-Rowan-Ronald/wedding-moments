import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'

interface Props {
  onChoose: (language: Language) => void
}

export default function LanguageSelect({ onChoose }: Props) {
  const { project, languages } = weddingConfig

  return (
    <main className="lang-select">
      <div className="lang-select__card">
        <p className="eyebrow">Welcome</p>
        <hr className="gold-rule" />
        <h1>{project.title}</h1>
        <p className="lang-select__tagline">{project.tagline}</p>
        <p lang="te" className="lang-select__telugu">
          {languages.telugu.invitationHeading}
        </p>

        <hr className="gold-rule" />

        <p className="lang-select__prompt">
          Please choose your language <span lang="te">/ భాషను ఎంచుకోండి</span>
        </p>

        <div className="lang-select__actions">
          {languages.available.includes('en') && (
            <button type="button" className="btn" onClick={() => onChoose('en')}>
              English
            </button>
          )}
          {languages.available.includes('te') && (
            <button
              type="button"
              className="btn btn--ghost"
              lang="te"
              onClick={() => onChoose('te')}
            >
              తెలుగు
            </button>
          )}
        </div>
      </div>
    </main>
  )
}