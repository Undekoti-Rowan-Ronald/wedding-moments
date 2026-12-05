import { useState } from 'react'
import Reveal from '../components/Reveal'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import '../styles/photos.css'
import '../styles/sections.css'

// Small labels for this section only. The Telugu words are DRAFTS for family review.
const labels = {
  en: { heading: 'With Love', alt: 'Family photograph' },
  te: { heading: 'ప్రేమతో', alt: 'కుటుంబ ఫోటో' },
} as const

// Plain file names only: no folders, no web addresses
const SAFE_FILE_NAME = /^[\w-]+(\.[\w-]+)*\.(jpe?g|png|webp)$/i

function Photo({ fileName, alt }: { fileName: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null // a missing image disappears quietly

  return (
    <figure className="photos__frame">
      <img
        src={`${import.meta.env.BASE_URL}images/family/${fileName}`}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </figure>
  )
}

export default function FamilyPhotos({ language }: { language: Language }) {
  const { optionalFamilyPhotos } = weddingConfig.design
  const label = labels[language]

  if (!optionalFamilyPhotos.enabled) return null

  const fileNames = optionalFamilyPhotos.items
    .filter((name) => typeof name === 'string' && SAFE_FILE_NAME.test(name))
    .slice(0, optionalFamilyPhotos.maximumCount)

  // No approved photos: render nothing at all (no empty gallery, no blank space)
  if (fileNames.length === 0) return null

  return (
    <section className="section photos" aria-labelledby="photos-heading">
      <div className="container text-center">
        <Reveal>
          <h2 id="photos-heading" className="eyebrow">
            {label.heading}
          </h2>
          <hr className="gold-rule" />
        </Reveal>

        <Reveal delay={150}>
          <div className={`photos__grid ${fileNames.length > 1 ? 'photos__grid--two' : ''}`}>
            {fileNames.map((name) => (
              <Photo key={name} fileName={name} alt={label.alt} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}