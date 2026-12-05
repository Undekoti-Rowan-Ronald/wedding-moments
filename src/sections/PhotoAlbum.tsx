import Reveal from '../components/Reveal'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import { isGooglePhotosUrl } from '../utils/links'
import '../styles/extras.css'
import '../styles/sections.css'

// Telugu wording is a DRAFT: it needs family review before publishing.
const labels = {
  en: {
    heading: 'Photo Album',
    viewText: 'Relive the day through the photographs shared by our families.',
    addText:
      'Relive the day through the photographs shared by our families and guests, and add your own memories too.',
    button: 'Open Photo Album',
  },
  te: {
    heading: 'ఫోటో ఆల్బమ్',
    viewText: 'మన కుటుంబాలు పంచుకున్న ఫోటోల ద్వారా ఆ రోజును మళ్ళీ స్మరించుకోండి.',
    addText:
      'మన కుటుంబాలు మరియు అతిథులు పంచుకున్న ఫోటోల ద్వారా ఆ రోజును మళ్ళీ స్మరించుకోండి, మీ జ్ఞాపకాలను కూడా జోడించండి.',
    button: 'ఫోటో ఆల్బమ్ తెరవండి',
  },
} as const

export default function PhotoAlbum({ language }: { language: Language }) {
  const { photoAlbum } = weddingConfig.features
  const label = labels[language]

  // Hidden unless switched on AND the link is a real Google Photos address
  if (!photoAlbum.enabled || !isGooglePhotosUrl(photoAlbum.url)) return null

  return (
    <section className="section album" aria-labelledby="album-heading">
      <div className="container text-center">
        <Reveal>
          <h2 id="album-heading" className="eyebrow">
            {label.heading}
          </h2>
          <hr className="gold-rule" />
          <p className="extras__text">{photoAlbum.guestsCanAdd ? label.addText : label.viewText}</p>
        </Reveal>

        <Reveal delay={150}>
          <div className="extras__actions">
            <a
              className="btn"
              href={photoAlbum.url as string}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label.button}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}