/** How far a time zone is ahead of UTC at a given moment, in milliseconds. */
function getOffsetMs(utcMs: number, timeZone: string): number {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  const base = Math.floor(utcMs / 1000) * 1000
  const parts = formatter.formatToParts(new Date(base))
  const pick = (type: string): number => Number(parts.find((part) => part.type === type)?.value)
  const asIfUtc = Date.UTC(
    pick('year'),
    pick('month') - 1,
    pick('day'),
    pick('hour') % 24,
    pick('minute'),
    pick('second'),
  )
  return asIfUtc - base
}

/**
 * Turns "2027-02-03" + "00:00:00" in a named time zone into one exact moment (UTC milliseconds).
 * It never depends on the visitor's own time zone. Returns NaN when the input is invalid.
 */
export function zonedTimeToUtcMs(date: string, time: string, timeZone: string): number {
  try {
    const [year, month, day] = date.split('-').map(Number)
    const [hour, minute, second = 0] = time.split(':').map(Number)
    const naive = Date.UTC(year, month - 1, day, hour, minute, second)
    if (Number.isNaN(naive)) return Number.NaN
    let guess = naive - getOffsetMs(naive, timeZone)
    guess = naive - getOffsetMs(guess, timeZone) // second pass handles daylight-saving edges
    return guess
  } catch {
    return Number.NaN
  }
}

export interface Duration {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function splitDuration(totalMs: number): Duration {
  const safe = Math.max(0, totalMs)
  const totalSeconds = Math.floor(safe / 1000)
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}