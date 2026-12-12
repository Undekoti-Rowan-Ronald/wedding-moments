import Reveal from '../components/Reveal'
import { uiText } from '../data/uiText'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import { localized } from '../utils/localize'
import '../styles/family.css'
import '../styles/sections.css'

export default function FamilyInvitation({ language }: { language: Language }) {
  const { languages, families } = weddingConfig
  const text = uiText[language]
  const isTelugu = language === 'te'

  const opening = isTelugu ? languages.telugu.openingLine : languages.english.openingLine
  const message = isTelugu ? languages.telugu.familyInvitation : languages.english.familyInvitation
  const isDraft = isTelugu && languages.telugu.translationStatus.startsWith('DRAFT')

  const brideFather = localized(language, families.brideSide.father, families.brideSide.teluguFather)
  const brideMother = localized(language, families.brideSide.mother, families.brideSide.teluguMother)
  const groomFather = localized(language, families.groomSide.father, families.groomSide.teluguFather)
  const groomMother = localized(language, families.groomSide.mother, families.groomSide.teluguMother)

  return (
    <section className="section family" aria-labelledby="family-heading">
      <div className="container text-center">
        <Reveal>
          <h2 id="family-heading" className="eyebrow">
            {text.theInvitation}
          </h2>
          <hr className="gold-rule" />
        </Reveal>

        {(opening || message) && (
          <Reveal delay={150}>
            <div className="prose">
              {opening && <p className="family__opening">{opening}</p>}
              {message && <p className="family__message">{message}</p>}
            </div>
          </Reveal>
        )}

        {import.meta.env.DEV && (isDraft || !message) && (
          <p className="dev-note" lang="en">
            Development note (visitors do not see this):{' '}
            {message
              ? 'this Telugu wording is a draft and needs family review before the site is published.'
              : 'the invitation wording for this language has not been written in wedding.config.json yet.'}
          </p>
        )}

        <div className="family__cards">
          <Reveal delay={200}>
            <div className="family-card">
              <p className="family-card__label">{text.daughterOf}</p>
              <p className="family-card__names">
                <span lang={brideFather.lang}>{brideFather.text}</span>
                <span className="family-card__amp">&amp;</span>
                <span lang={brideMother.lang}>{brideMother.text}</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={350}>
            <div className="family-card">
              <p className="family-card__label">{text.sonOf}</p>
              <p className="family-card__names">
                <span lang={groomFather.lang}>{groomFather.text}</span>
                <span className="family-card__amp">&amp;</span>
                <span lang={groomMother.lang}>{groomMother.text}</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
