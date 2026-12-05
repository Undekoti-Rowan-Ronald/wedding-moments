import type { Language } from '../hooks/useLanguage'

interface Props {
  current: Language
  onChange: (language: Language) => void
}

export default function LanguageSwitcher({ current, onChange }: Props) {
  return (
    <nav className="lang-switcher" aria-label="Language / భాష">
      <button
        type="button"
        lang="en"
        aria-pressed={current === 'en'}
        onClick={() => onChange('en')}
      >
        English
      </button>
      <button
        type="button"
        lang="te"
        aria-pressed={current === 'te'}
        onClick={() => onChange('te')}
      >
        తెలుగు
      </button>
    </nav>
  )
}