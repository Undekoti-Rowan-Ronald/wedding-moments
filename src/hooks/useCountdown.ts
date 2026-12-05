import { useEffect, useState } from 'react'

/** Milliseconds remaining until targetMs (never negative). Updates once per second. */
export function useCountdown(targetMs: number): number {
  const [now, setNow] = useState<number>(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id) // stops the timer when the section goes away
  }, [])

  return Math.max(0, targetMs - now)
}