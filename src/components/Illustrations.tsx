/** Fine-line church with a cross. Decorative only. */
export function ChurchLineArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* ground */}
      <path className="draw" pathLength={1} d="M8 150 H192" />
      {/* tower and spire */}
      <path className="draw" pathLength={1} d="M82 150 V70 L100 26 L118 70 V150" />
      {/* cross */}
      <path className="draw" pathLength={1} d="M100 26 V8 M93 15 H107" />
      {/* side wings */}
      <path className="draw" pathLength={1} d="M82 150 H30 V100 L82 88" />
      <path className="draw" pathLength={1} d="M118 150 H170 V100 L118 88" />
      {/* door */}
      <path className="draw" pathLength={1} d="M90 150 V128 A10 10 0 0 1 110 128 V150" />
      {/* tower windows */}
      <circle className="draw" pathLength={1} cx="100" cy="80" r="4.5" />
      <path className="draw" pathLength={1} d="M95 110 V98 A5 5 0 0 1 105 98 V110 Z" />
      {/* side windows */}
      <path className="draw" pathLength={1} d="M45 140 V124 A5 5 0 0 1 55 124 V140" />
      <path className="draw" pathLength={1} d="M62 140 V124 A5 5 0 0 1 72 124 V140" />
      <path className="draw" pathLength={1} d="M128 140 V124 A5 5 0 0 1 138 124 V140" />
      <path className="draw" pathLength={1} d="M145 140 V124 A5 5 0 0 1 155 124 V140" />
    </svg>
  )
}

/** Delicate floral line divider with a small cross at its centre. Decorative only. */
export function FloralDivider({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* stems */}
      <path d="M10 20 C40 20 60 8 98 20" />
      <path d="M230 20 C200 20 180 8 142 20" />
      {/* leaves on the left */}
      <ellipse cx="38" cy="14.5" rx="7" ry="2.8" transform="rotate(-25 38 14.5)" />
      <ellipse cx="62" cy="13" rx="7" ry="2.8" transform="rotate(-15 62 13)" />
      <ellipse cx="84" cy="15.5" rx="6" ry="2.4" transform="rotate(10 84 15.5)" />
      {/* leaves on the right */}
      <ellipse cx="202" cy="14.5" rx="7" ry="2.8" transform="rotate(25 202 14.5)" />
      <ellipse cx="178" cy="13" rx="7" ry="2.8" transform="rotate(15 178 13)" />
      <ellipse cx="156" cy="15.5" rx="6" ry="2.4" transform="rotate(-10 156 15.5)" />
      {/* centre cross */}
      <path d="M120 9 V31 M111 17 H129" />
    </svg>
  )
}