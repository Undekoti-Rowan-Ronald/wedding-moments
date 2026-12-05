import { useEffect, useRef, useState } from 'react'
import Reveal from '../components/Reveal'
import { GameIcon } from '../components/GameIcons'
import type { IconName } from '../components/GameIcons'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import '../styles/games.css'
import '../styles/sections.css'

// Telugu wording is a DRAFT: it needs family review before publishing.
const labels = {
  en: {
    title: 'Memory Match',
    help: 'Flip two cards at a time and find all the matching pairs.',
    moves: 'Moves',
    done: 'Beautiful! You matched every pair.',
    again: 'Play again',
    faceDown: 'face down',
    card: 'Card',
  },
  te: {
    title: 'జ్ఞాపకశక్తి ఆట',
    help: 'ఒకేసారి రెండు కార్డులను తిప్పి, సరిపోలే జతలను కనుగొనండి.',
    moves: 'ప్రయత్నాలు',
    done: 'అద్భుతం! మీరు అన్ని జతలను కనుగొన్నారు.',
    again: 'మళ్ళీ ఆడండి',
    faceDown: 'తిప్పని కార్డు',
    card: 'కార్డు',
  },
} as const

const PAIRS: { id: IconName; en: string; te: string }[] = [
  { id: 'ring', en: 'Ring', te: 'ఉంగరం' },
  { id: 'flower', en: 'Flower', te: 'పువ్వు' },
  { id: 'heart', en: 'Heart', te: 'హృదయం' },
  { id: 'dove', en: 'Dove', te: 'పావురం' },
  { id: 'cross', en: 'Cross', te: 'శిలువ' },
  { id: 'bell', en: 'Bell', te: 'గంట' },
]

interface Card {
  key: string
  id: IconName
}

function shuffledDeck(): Card[] {
  const cards: Card[] = PAIRS.flatMap((pair) => [
    { key: `${pair.id}-a`, id: pair.id },
    { key: `${pair.id}-b`, id: pair.id },
  ])
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }
  return cards
}

export default function MemoryMatch({ language }: { language: Language }) {
  const config = weddingConfig.features.games.memoryMatch
  const text = labels[language]

  const [deck, setDeck] = useState<Card[]>(shuffledDeck)
  const [flipped, setFlipped] = useState<number[]>([])
  const [matched, setMatched] = useState<IconName[]>([])
  const [moves, setMoves] = useState(0)
  const timer = useRef<number | null>(null)

  // Stop any waiting timer when the game goes away
  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    }
  }, [])

  if (!config.enabled) return null

  const complete = matched.length === PAIRS.length

  function nameOf(id: IconName): string {
    const pair = PAIRS.find((item) => item.id === id)
    return pair ? pair[language] : id
  }

  function flip(index: number) {
    if (flipped.length >= 2) return
    if (flipped.includes(index) || matched.includes(deck[index].id)) return

    const next = [...flipped, index]
    setFlipped(next)

    if (next.length === 2) {
      setMoves((count) => count + 1)
      const [first, second] = next
      const isPair = deck[first].id === deck[second].id
      timer.current = window.setTimeout(
        () => {
          if (isPair) setMatched((list) => [...list, deck[first].id])
          setFlipped([])
          timer.current = null
        },
        isPair ? 450 : 900,
      )
    }
  }

  function reset() {
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = null
    setDeck(shuffledDeck())
    setFlipped([])
    setMatched([])
    setMoves(0)
  }

  return (
    <Reveal delay={100}>
      <div className="game">
        <h3 className="game__title">{text.title}</h3>
        <p className="game__help">{text.help}</p>

        <div className="mm-grid">
          {deck.map((card, index) => {
            const isMatched = matched.includes(card.id)
            const isOpen = isMatched || flipped.includes(index)
            const classes = ['mm-card']
            if (isOpen) classes.push('is-open')
            if (isMatched) classes.push('is-matched')
            return (
              <button
                key={card.key}
                type="button"
                className={classes.join(' ')}
                aria-label={isOpen ? nameOf(card.id) : `${text.card} ${index + 1}, ${text.faceDown}`}
                aria-disabled={isMatched}
                onClick={() => flip(index)}
              >
                <span className="mm-card__inner">
                  <span className="mm-face mm-face--back" />
                  <span className="mm-face mm-face--front">
                    <GameIcon name={card.id} />
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <p className="mm-score">
          {text.moves}: {moves}
        </p>
        <p className="game__status" role="status" aria-live="polite">
          {complete ? text.done : ''}
        </p>

        <div className="game__actions">
          <button type="button" className="btn btn--ghost" onClick={reset}>
            {text.again}
          </button>
        </div>
      </div>
    </Reveal>
  )
}