/** Slim pointed-arch line art, inspired by Deccan stone architecture. Decorative only. */
export function PointedArch({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 92"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 92 V54 C8 30 48 16 100 5 C152 16 192 30 192 54 V92" />
      <path d="M22 92 V56 C22 38 56 25 100 16 C144 25 178 38 178 56 V92" />
      <path d="M100 5 V0" />
      <circle cx="100" cy="30" r="2.2" />
      <path d="M92 92 V70 C92 62 96 58 100 56 C104 58 108 62 108 70 V92" />
    </svg>
  )
}

/** A repeating diamond band inspired by Pochampally ikat textiles from Telangana. Decorative only. */
export function IkatBand({ id, className }: { id: string; className?: string }) {
  return (
    <svg
      className={className}
      width="100%"
      height="30"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={id} width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M15 3 L27 15 L15 27 L3 15 Z" fill="none" stroke="#9c5a3c" strokeWidth="1.2" />
          <path d="M15 9 L21 15 L15 21 L9 15 Z" fill="#c6a66b" opacity="0.55" />
          <path
            d="M15 0 V3 M15 27 V30 M0 15 H3 M27 15 H30"
            stroke="#9c5a3c"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="30" fill={`url(#${id})`} />
    </svg>
  )
}