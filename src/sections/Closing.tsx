import Reveal from '../components/Reveal'
import { uiText } from '../data/uiText'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import '../styles/closing.css'
import '../styles/sections.css'

function buildShareUrl(language: Language): string {
  // The address the site is running on, plus the visitor's language
  const base = `${window.location.origin}${import.meta.env.BASE_URL}`
  return `${base}?lang=${language}`
}

export default function Closing({ language }: { language: Language }) {
  const { features, project, languages } = weddingConfig
  const text = uiText[language]
  const isTelugu = language === 'te'

  const shareText = `${text.shareMessage}\n${buildShareUrl(language)}`
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`

  return (
    <footer className="section closing" aria-labelledby="closing-heading">
      <div className="container text-center">
        <Reveal>
          <h2 id="closing-heading" className="eyebrow">
            {text.withGratitude}
          </h2>
          <svg className="closing__cross" viewBox="0 0 40 40" aria-hidden="true">
            <path
              d="M20 6 V34 M11 15 H29"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </Reveal>

        <Reveal delay={150}>
          <div className="prose">
            <p className="closing__thanks">{text.thankYou}</p>
            <p className="closing__blessing">{text.blessing}</p>
            <p className="closing__signoff">{text.signOff}</p>
          </div>
        </Reveal>

        {features.whatsappShare && (
          <Reveal delay={250}>
            <div className="closing__share">
              <a className="btn" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <svg
                  className="btn__icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5A8.5 8.5 0 1 1 21 11.5z" />
                </svg>
                {text.shareWhatsApp}
              </a>
            </div>
          </Reveal>
        )}

        <p className="closing__title" lang={isTelugu ? 'te' : 'en'}>
          {isTelugu ? languages.telugu.invitationHeading : project.title}
        </p>

        {import.meta.env.DEV && (
          <p className="dev-note" lang="en">
            Development note (visitors do not see this): the share link currently points to{' '}
            {buildShareUrl(language)}. After deployment it automatically uses the real GitHub
            Pages address.
            {isTelugu ? ' The Telugu closing wording is a draft and needs family review.' : ''}
          </p>
        )}
      </div>
    </footer>
  )
}