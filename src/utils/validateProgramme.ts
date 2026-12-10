import type { WeddingConfig } from '../data/weddingConfig.types'
import type { ProgrammeSheetConfig } from '../data/programme.types'
import { textOrNull } from './programme'
import type { ConfigCheckResult } from './validateConfig'

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/
// One optional folder, then a plain file name ending in a picture extension
const PHOTO_PATH_RE = /^(?:[\w-]+\/)?[\w-]+(?:\.[\w-]+)*\.(jpe?g|png|webp)$/i

function checkSheet(name: string, sheet: ProgrammeSheetConfig | undefined, result: ConfigCheckResult) {
  if (!sheet) {
    result.errors.push(`programme.${name} is missing.`)
    return
  }
  if (!Array.isArray(sheet.activities)) {
    result.errors.push(`programme.${name}.activities must be a list written inside [ ].`)
    return
  }
  if (sheet.enabled && sheet.activities.filter((a) => a.enabled !== false).length === 0) {
    result.warnings.push(
      `programme.${name} is enabled but has no activities: the site shows "Programme details will be announced soon."`,
    )
  }

  sheet.activities.forEach((activity, index) => {
    const label = `programme.${name}.activities[${index}]`
    if (textOrNull(activity.title) === null) result.errors.push(`${label} needs a title.`)
    if (activity.order !== undefined && typeof activity.order !== 'number') {
      result.errors.push(`${label}.order must be a number such as 1, 2, 3 (no quotes).`)
    }
    if (activity.time != null && !TIME_RE.test(activity.time)) {
      result.errors.push(`${label}.time must be null or 24-hour HH:MM, for example "10:30".`)
    }
    if (textOrNull(activity.song?.lyrics) && activity.song?.lyricsProvided !== true) {
      result.warnings.push(`${label}: lyrics are hidden until lyricsProvided is set to true.`)
    }
    if (textOrNull(activity.verse?.text)) {
      if (activity.verse?.approved !== true || textOrNull(activity.verse?.translation) === null) {
        result.warnings.push(
          `${label}: the verse text is hidden until approved is true AND a translation name is given.`,
        )
      }
    }
  })
}

export function validateProgramme(config: WeddingConfig): ConfigCheckResult {
  const result: ConfigCheckResult = { errors: [], warnings: [] }

  const programme = config.programme
  if (programme?.enabled) {
    checkSheet('ceremony', programme.ceremony, result)
    checkSheet('reception', programme.reception, result)
  }

  const photo = config.design?.venuePhotos?.ceremony
  if (photo?.enabled) {
    if (typeof photo.path !== 'string' || !PHOTO_PATH_RE.test(photo.path)) {
      result.errors.push(
        'design.venuePhotos.ceremony.path must be a plain file path such as "chruch/chruch_image.jpg".',
      )
    }
    if (textOrNull(photo.alt) === null) {
      result.errors.push('design.venuePhotos.ceremony.alt needs a short description of the photo.')
    }
  }

  return result
}