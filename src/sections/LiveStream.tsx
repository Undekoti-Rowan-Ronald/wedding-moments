import { useState } from 'react'
import Reveal from '../components/Reveal'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import { getYouTubeVideoId, isYouTubeUrl } from '../utils/links'
import '../styles/extras.css'
import '../styles/sections.css'

// Telugu wording is a DRAFT: it needs family review before publishing.
const labels = {
  en: {
    heading: 'Live Stream',
    text: 'Unable to join us in person? Watch the wedding live and be with us in spirit.',
    watchLive: 'Watch Live',
    openYouTube: 'Open on YouTube',
    watchOnYouTube: 'Watch on YouTube',
    playerTitle: 'The Undekoti Wedding live stream',
  },
  te: {
    heading: 'ప్రత్యక్ష ప్రసారం',
    text: 'స్వయంగా రాలేకపోతున్నారా? వివాహ వేడుకను ప్రత్యక్షంగా చూసి, మనసారా మాతో ఉండండి.',
    watchLive: 'ప్రత్యక్షంగా చూడండి',
    openYouTube: 'YouTube లో తెరవండి',
    watchOnYouTube: 'YouTube లో చూడండి',
    playerTitle: 'ది ఉండేకోటి వివాహ మహోత్సవం ప్రత్యక్ష ప్రసారం',
  },
} as const

export default function LiveStream({ language }: { language: Language }) {
  const { liveStream } = weddingConfig.features
  const [showPlayer, setShowPlayer] = useState(false)
  const label = labels[language]

  // Hidden unless switched on AND the link is a real YouTube address
  if (!liveStream.enabled || !isYouTubeUrl(liveStream.youtubeUrl)) return null

  const youtubeUrl = liveStream.youtubeUrl as string
  const videoId = getYouTubeVideoId(youtubeUrl)

  return (
    <section className="section live" aria-labelledby="live-heading">
      <div className="container text-center">
        <Reveal>
          <h2 id="live-heading" className="eyebrow">
            {label.heading}
          </h2>
          <hr className="gold-rule" />
          <p className="extras__text">{label.text}</p>
        </Reveal>

        <Reveal delay={150}>
          {showPlayer && videoId ? (
            <div className="live__player">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                title={label.playerTitle}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          ) : null}

          <div className="extras__actions">
            {videoId ? (
              <>
                {!showPlayer && (
                  <button type="button" className="btn" onClick={() => setShowPlayer(true)}>
                    {label.watchLive}
                  </button>
                )}
                <a
                  className={showPlayer ? 'btn' : 'btn btn--ghost'}
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label.openYouTube}
                </a>
              </>
            ) : (
              <a className="btn" href={youtubeUrl} target="_blank" rel="noopener noreferrer">
                {label.watchOnYouTube}
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}