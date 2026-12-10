import type { ProgrammeActivity, ProgrammeSheetConfig } from '../data/programme.types'

/** Returns trimmed text, or null when the value is empty or not text. */
export function textOrNull(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null
}

/** Activities that are switched on and have a title, in the order set in the config. */
export function getVisibleActivities(sheet: ProgrammeSheetConfig | undefined): ProgrammeActivity[] {
  if (!sheet || !Array.isArray(sheet.activities)) return []
  return sheet.activities
    .map((activity, index) => ({ activity, index }))
    .filter(({ activity }) => activity.enabled !== false && textOrNull(activity.title) !== null)
    .sort(
      (a, b) =>
        (typeof a.activity.order === 'number' ? a.activity.order : 9999) -
          (typeof b.activity.order === 'number' ? b.activity.order : 9999) || a.index - b.index,
    )
    .map(({ activity }) => activity)
}