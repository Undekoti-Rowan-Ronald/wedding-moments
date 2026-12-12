import { useMemo, useState } from 'react'
import type { KeyboardEvent } from 'react'
import Reveal from '../components/Reveal'
import { weddingConfig } from '../data/weddingConfig'
import type { Language } from '../hooks/useLanguage'
import {
  buildWordSearch,
  cleanTeluguWords,
  cleanWords,
  englishEntries,
  findMatch,
  getLine,
} from '../utils/wordSearch'
import type { Cell } from '../utils/wordSearch'
import '../styles/games.css'
import '../styles/sections.css'

// Telugu wording is a DRAFT: it needs family review before publishing.
const labels = {
  en: {
    title: 'Find the Wedding Words',
    help: 'Tap the first letter of a word, then tap its last letter. Words run across, down or diagonally down-right.',
    gridLabel: 'Word search grid',
    wordsHeading: 'Words to find',
    foundPrefix: 'Found:',
    foundWord: '(found)',
    allFound: 'Wonderful! You found every word. God bless you!',
    again: 'Play again',
  },
  te: {
    title: 'వివాహ పదాలను కనుగొనండి',
    help: 'ఒక పదం మొదటి అక్షరాన్ని తాకి, ఆ తర్వాత చివరి అక్షరాన్ని తాకండి. పదాలు అడ్డంగా, నిలువుగా లేదా కుడివైపు కిందికి ఏటవాలుగా ఉంటాయి.',
    gridLabel: 'పదాల గడి',
    wordsHeading: 'కనుగొనవలసిన పదాలు',
    foundPrefix: 'దొరికింది:',
    foundWord: '(దొరికింది)',
    allFound: 'అద్భుతం! మీరు అన్ని పదాలను కనుగొన్నారు. దేవుడు మిమ్మల్ని ఆశీర్వదించును గాక!',
    again: 'మళ్ళీ ఆడండి',
  },
} as const

export default function WordSearch({ language }: { language: Language }) {
  const config = weddingConfig.features.games.wordSearch
  const text = labels[language]
  // Telugu page uses Telugu words when supplied; otherwise the English words
  const entries = useMemo(() => {
    if (language === 'te') {
      const telugu = cleanTeluguWords(config.teluguWords)
      if (telugu.length > 0) return { list: telugu, lang: 'te' as const }
    }
    return { list: englishEntries(cleanWords(config.words)), lang: 'en' as const }
  }, [config.words, config.teluguWords, language])
  const wordList = entries.list.map((entry) => entry.id)
  const puzzle = useMemo(() => buildWordSearch(entries.list, entries.lang), [entries])

  // Start fresh when the language (and so the puzzle) changes
  const [puzzleKey, setPuzzleKey] = useState(entries.lang)
  const [start, setStart] = useState<Cell | null>(null)
  const [found, setFound] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const [focusCell, setFocusCell] = useState<Cell>([0, 0])

  if (puzzleKey !== entries.lang) {
    setPuzzleKey(entries.lang)
    setStart(null)
    setFound([])
    setMessage('')
  }

  if (!config.enabled || !puzzle) return null

  const foundKeys = new Set<string>()
  for (const placement of puzzle.placements) {
    if (found.includes(placement.word)) {
      for (const [row, col] of placement.cells) foundKeys.add(`${row},${col}`)
    }
  }

  function select(row: number, col: number) {
    if (!puzzle) return
    if (start === null) {
      setStart([row, col])
      return
    }
    if (start[0] === row && start[1] === col) {
      setStart(null)
      return
    }
    const line = getLine(start, [row, col])
    const match = line ? findMatch(line, puzzle.placements) : null
    if (match && !found.includes(match.word)) {
      const next = [...found, match.word]
      setFound(next)
      setStart(null)
      setMessage(
        next.length === puzzle.placements.length
          ? text.allFound
          : `${text.foundPrefix} ${match.word}`,
      )
    } else {
      setStart([row, col]) // not a word: treat this tap as a new first letter
      setMessage('')
    }
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, row: number, col: number) {
    const moves: Record<string, Cell> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    }
    const move = moves[event.key]
    if (!move || !puzzle) return
    event.preventDefault()
    const limit = puzzle.size - 1
    const nextRow = Math.min(Math.max(row + move[0], 0), limit)
    const nextCol = Math.min(Math.max(col + move[1], 0), limit)
    setFocusCell([nextRow, nextCol])
    document.getElementById(`ws-${nextRow}-${nextCol}`)?.focus()
  }

  function reset() {
    setStart(null)
    setFound([])
    setMessage('')
  }

  return (
    <Reveal>
      <div className="game">
        <h3 className="game__title">{text.title}</h3>
        <p className="game__help">{text.help}</p>

        <div
          className="ws-grid"
          lang={entries.lang}
          role="group"
          aria-label={text.gridLabel}
          style={{ gridTemplateColumns: `repeat(${puzzle.size}, minmax(0, 1fr))` }}
        >
          {puzzle.grid.map((letters, row) =>
            letters.map((letter, col) => {
              const key = `${row},${col}`
              const isStart = start !== null && start[0] === row && start[1] === col
              const isFound = foundKeys.has(key)
              const classes = ['ws-cell']
              if (isStart) classes.push('ws-cell--start')
              if (isFound) classes.push('ws-cell--found')
              return (
                <button
                  key={key}
                  id={`ws-${row}-${col}`}
                  type="button"
                  className={classes.join(' ')}
                  tabIndex={focusCell[0] === row && focusCell[1] === col ? 0 : -1}
                  aria-label={
                    language === 'te'
                      ? `${letter}, వరుస ${row + 1}, నిలువు ${col + 1}${isFound ? ', దొరికింది' : ''}`
                      : `${letter}, row ${row + 1}, column ${col + 1}${isFound ? ', found' : ''}`
                  }
                  aria-pressed={isStart}
                  onFocus={() => setFocusCell([row, col])}
                  onKeyDown={(event) => handleKey(event, row, col)}
                  onClick={() => select(row, col)}
                >
                  {letter}
                </button>
              )
            }),
          )}
        </div>

        <p className="game__help">{text.wordsHeading}</p>
        <ul className="ws-words" lang={entries.lang}>
          {wordList.map((word) => {
            const isFound = found.includes(word)
            return (
              <li key={word} className={isFound ? 'ws-word ws-word--found' : 'ws-word'}>
                {word}
                {isFound && <span className="sr-only"> {text.foundWord}</span>}
              </li>
            )
          })}
        </ul>

        <p className="game__status" role="status" aria-live="polite">
          {message}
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