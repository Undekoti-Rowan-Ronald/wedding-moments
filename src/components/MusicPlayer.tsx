import { useEffect, useRef, useState } from 'react'
import { uiText } from '../data/uiText'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import '../styles/music.css'

// Plain file names only: no folders, no web addresses
const SAFE_AUDIO_NAME = /^[\w-]+(\.[\w-]+)*\.(mp3|m4a|ogg|wav)$/i

export default function MusicPlayer({ language }: { language: Language }) {
  const { music } = weddingConfig.features
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [broken, setBroken] = useState(false)
  const text = uiText[language]

  // Pause when the visitor leaves the tab, and stop when the player goes away
  useEffect(() => {
    const audio = audioRef.current
    function handleHidden() {
      if (document.hidden) audio?.pause()
    }
    document.addEventListener('visibilitychange', handleHidden)
    return () => {
      document.removeEventListener('visibilitychange', handleHidden)
      audio?.pause()
    }
  }, [])

  // Show the player only with a real, licensed audio file. Nothing ever autoplays.
  const ready =
    music.enabled &&
    music.licenseConfirmed &&
    typeof music.audioPath === 'string' &&
    SAFE_AUDIO_NAME.test(music.audioPath)

  if (!ready || broken) return null

  const src = `${import.meta.env.BASE_URL}music/${music.audioPath}`
  const label = playing ? text.pauseMusic : text.playMusic

  async function toggle() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        setPlaying(false) // the browser refused: stay silent
      }
    } else {
      audio.pause()
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setBroken(true)}
      />
      <button
        type="button"
        className="music-toggle"
        onClick={toggle}
        aria-label={label}
        aria-pressed={playing}
        title={label}
      >
        {playing ? (
          <svg className="music-toggle__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg className="music-toggle__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
          </svg>
        )}
      </button>
    </>
  )
}