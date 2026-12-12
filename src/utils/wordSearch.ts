export type Cell = [number, number]

export interface Placement {
  word: string
  cells: Cell[]
}

export interface WordSearchPuzzle {
  size: number
  grid: string[][]
  placements: Placement[]
}

// Words run across, down, or diagonally down-right (easy to follow on a phone)
const DIRECTIONS: Cell[] = [
  [0, 1],
  [1, 0],
  [1, 1],
]
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
// Common Telugu aksharas used to fill the empty cells of the Telugu puzzle
const TELUGU_FILLER = ['అ','ఆ','ఇ','ఈ','ఉ','ఎ','ఏ','ఒ','క','గ','చ','జ','ట','త','ద','న','ప','బ','మ','య','ర','ల','వ','శ','స','హ','కా','మీ','రు','తె','నా','దా','రా','లా','వా','సా']

/** A hidden word: `id` is what the guest sees in the list, `tokens` is one grid cell each. */
export interface WordEntry {
  id: string
  tokens: string[]
}

function hashString(value: string): number {
  let hash = 2166136261
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

// Small seeded random generator: the same words always give the same puzzle
function makeRandom(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Keeps only sensible words: capital letters A-Z, 3 to 10 letters, at most 10 words. */
export function cleanWords(input: unknown): string[] {
  if (!Array.isArray(input)) return []
  const seen = new Set<string>()
  for (const item of input) {
    if (typeof item !== 'string') continue
    const word = item.toUpperCase().replace(/[^A-Z]/g, '')
    if (word.length >= 3 && word.length <= 10) seen.add(word)
  }
  return [...seen].slice(0, 10)
}

export function englishEntries(words: string[]): WordEntry[] {
  return words.map((word) => ({ id: word, tokens: word.split('') }))
}

/** Telugu words are written with a hyphen between aksharas, e.g. "వి-వా-హం" (one cell each). */
export function cleanTeluguWords(input: unknown): WordEntry[] {
  if (!Array.isArray(input)) return []
  const seen = new Set<string>()
  const entries: WordEntry[] = []
  for (const item of input) {
    if (typeof item !== 'string') continue
    const tokens = item.split('-').map((part) => part.trim()).filter(Boolean)
    const id = tokens.join('')
    if (tokens.length < 2 || tokens.length > 10 || seen.has(id)) continue
    seen.add(id)
    entries.push({ id, tokens })
  }
  return entries.slice(0, 10)
}

function tryBuild(words: WordEntry[], size: number, seed: number, filler: string[]): WordSearchPuzzle | null {
  const random = makeRandom(seed)
  const grid: (string | null)[][] = Array.from({ length: size }, () =>
    Array<string | null>(size).fill(null),
  )
  const placements: Placement[] = []
  const ordered = [...words].sort((a, b) => b.tokens.length - a.tokens.length)

  for (const entry of ordered) {
    const word = entry.tokens
    let placed = false
    for (let attempt = 0; attempt < 400 && !placed; attempt++) {
      const [dr, dc] = DIRECTIONS[Math.floor(random() * DIRECTIONS.length)]
      const row = Math.floor(random() * size)
      const col = Math.floor(random() * size)
      const endRow = row + dr * (word.length - 1)
      const endCol = col + dc * (word.length - 1)
      if (endRow >= size || endCol >= size) continue

      let fits = true
      for (let i = 0; i < word.length; i++) {
        const existing = grid[row + dr * i][col + dc * i]
        if (existing !== null && existing !== word[i]) {
          fits = false
          break
        }
      }
      if (!fits) continue

      const cells: Cell[] = []
      for (let i = 0; i < word.length; i++) {
        grid[row + dr * i][col + dc * i] = word[i]
        cells.push([row + dr * i, col + dc * i])
      }
      placements.push({ word: entry.id, cells })
      placed = true
    }
    if (!placed) return null
  }

  const filled = grid.map((line) =>
    line.map((letter) => letter ?? filler[Math.floor(random() * filler.length)]),
  )
  return { size, grid: filled, placements }
}

export function buildWordSearch(
  words: WordEntry[],
  language: 'en' | 'te' = 'en',
): WordSearchPuzzle | null {
  if (words.length === 0) return null
  const filler = language === 'te' ? TELUGU_FILLER : ALPHABET
  const size = Math.max(10, ...words.map((word) => word.tokens.length))
  const base = hashString(words.map((word) => word.id).join('|'))
  for (let offset = 0; offset < 50; offset++) {
    const puzzle = tryBuild(words, size, base + offset, filler)
    if (puzzle) return puzzle
  }
  return null
}

/** The straight line of cells between two taps, or null if they are not in line. */
export function getLine(start: Cell, end: Cell): Cell[] | null {
  const dr = end[0] - start[0]
  const dc = end[1] - start[1]
  const steps = Math.max(Math.abs(dr), Math.abs(dc))
  if (steps === 0) return null
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null

  const stepRow = Math.sign(dr)
  const stepCol = Math.sign(dc)
  const cells: Cell[] = []
  for (let i = 0; i <= steps; i++) {
    cells.push([start[0] + stepRow * i, start[1] + stepCol * i])
  }
  return cells
}

function lineKey(cells: Cell[]): string {
  return cells.map((cell) => cell.join(',')).join(';')
}

/** Does this line of cells match a hidden word (forwards or backwards)? */
export function findMatch(line: Cell[], placements: Placement[]): Placement | null {
  const forward = lineKey(line)
  const backward = lineKey([...line].reverse())
  return (
    placements.find((placement) => {
      const key = lineKey(placement.cells)
      return key === forward || key === backward
    }) ?? null
  )
}