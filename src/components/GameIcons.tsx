export type IconName = 'ring' | 'flower' | 'heart' | 'dove' | 'cross' | 'bell'

/** Original line icons for the memory game. Decorative: the card carries its own label. */
export function GameIcon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === 'ring' && (
        <>
          <circle cx="12" cy="15" r="6" />
          <path d="M9 6.5 L12 3 L15 6.5 L12 9.5 Z" />
        </>
      )}
      {name === 'flower' && (
        <>
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="12"
              cy="6.5"
              rx="2.6"
              ry="3.8"
              transform={`rotate(${angle} 12 12)`}
            />
          ))}
          <circle cx="12" cy="12" r="1.8" />
        </>
      )}
      {name === 'heart' && (
        <path d="M12 21 C5 15 3 11 3 8 a4.5 4.5 0 0 1 9 -1 a4.5 4.5 0 0 1 9 1 c0 3 -2 7 -9 13 z" />
      )}
      {name === 'dove' && (
        <>
          <path d="M4 17 C8 19 14 18 17 13 C18 11 18 9 19 8 L21 8.5 L19.5 10 C19.8 12.5 18.5 15 16 16.5 C12 19 7 19 4 17 Z" />
          <path d="M9 15 C9 10 12 6 16 4 C16 8 14 12 11 15" />
        </>
      )}
      {name === 'cross' && <path d="M12 3 V21 M6 9 H18" />}
      {name === 'bell' && (
        <>
          <path d="M6 17 H18 C17 15 17 13 17 10 A5 5 0 0 0 7 10 C7 13 7 15 6 17 Z" />
          <path d="M10 20 A2 2 0 0 0 14 20" />
        </>
      )}
    </svg>
  )
}