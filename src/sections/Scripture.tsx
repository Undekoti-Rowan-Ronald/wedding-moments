import { FloralDivider } from '../components/Illustrations'
import Reveal from '../components/Reveal'
import { uiText } from '../data/uiText'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import '../styles/sections.css'

export default function Scripture({ language }: { language: Language }) {
  const { scripture } = weddingConfig
  const text = uiText[language]
  const isTelugu = language === 'te'

  // A verse is published only when the family has approved BOTH its version and its wording.
  const approved = isTelugu
    ? scripture.teluguStatus === 'APPROVED' &&
      scripture.teluguTranslation !== null &&
      scripture.teluguText !== null
    : scripture.translationStatus === 'APPROVED' && scripture.translation !== null

  const reference = isTelugu ? (scripture.teluguReference ?? scripture.reference) : scripture.reference
  const verse = isTelugu ? scripture.teluguText : scripture.proposedEnglishText
  const version = isTelugu ? scripture.teluguTranslation : scripture.translation
  const showVerse = approved && Boolean(verse)

  // The reference stays in English letters until a Telugu form is supplied
  const referenceLang = isTelugu && !scripture.teluguReference ? 'en' : undefined

  return (
    <section className="section scripture" aria-labelledby="scripture-heading">
      <div className="container text-center">
        <Reveal>
          <h2 id="scripture-heading" className="eyebrow">
            {text.scripture}
          </h2>
          <FloralDivider className="scripture__ornament" />
        </Reveal>

        <Reveal delay={150}>
          <figure className="scripture__figure">
            {showVerse && (
              <blockquote className="scripture__verse" lang={isTelugu ? 'te' : 'en'}>
                <p>“{verse}”</p>
              </blockquote>
            )}
            <figcaption className="scripture__reference" lang={referenceLang}>
              {reference}
              {showVerse && version ? ` (${version})` : ''}
            </figcaption>
          </figure>
        </Reveal>

        {import.meta.env.DEV && !showVerse && (
          <p className="dev-note" lang="en">
            Development note (visitors do not see this): the {isTelugu ? 'Telugu' : 'English'}{' '}
            verse text is hidden until its Bible version and wording are approved in
            wedding.config.json.
          </p>
        )}
      </div>
    </section>
  )
}