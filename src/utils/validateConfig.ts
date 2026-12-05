import type { EventDetails, WeddingConfig } from '../data/weddingConfig.types'
import { isGooglePhotosUrl, isYouTubeUrl, getYouTubeVideoId } from './links'

export interface ConfigCheckResult {
  errors: string[]
  warnings: string[]
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const TIME_HM_RE = /^([01]\d|2[0-3]):[0-5]\d$/
const TIME_HMS_RE = /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/

function isNonEmpty(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

function isRealDate(value: unknown): boolean {
  if (typeof value !== 'string' || !DATE_RE.test(value)) return false
  const [y, m, d] = value.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  )
}

function isHttpsUrl(value: unknown): boolean {
  return typeof value === 'string' && value.startsWith('https://')
}

function isValidTimeZone(value: unknown): boolean {
  if (typeof value !== 'string') return false
  try {
    new Intl.DateTimeFormat('en', { timeZone: value })
    return true
  } catch {
    return false
  }
}

function checkEvent(
  key: string,
  event: EventDetails | undefined,
  errors: string[],
  warnings: string[],
): void {
  const label = `events.${key}`
  if (!event) {
    errors.push(`${label} is missing.`)
    return
  }
  if (!isNonEmpty(event.venueName)) errors.push(`${label}.venueName is required.`)
  if (!isNonEmpty(event.address)) errors.push(`${label}.address is required.`)
  if (!isRealDate(event.date)) {
    errors.push(`${label}.date must be a real date written as YYYY-MM-DD.`)
  }
  if (!isHttpsUrl(event.mapsUrl)) {
    errors.push(`${label}.mapsUrl must start with https://`)
  }
  if (event.time === null) {
    warnings.push(`${label}.time is not decided yet: the site will show "Time to be announced".`)
  } else if (!TIME_HM_RE.test(event.time)) {
    errors.push(`${label}.time must be null or 24-hour HH:MM, for example 10:30.`)
  }
}

export function validateConfig(config: WeddingConfig): ConfigCheckResult {
  const errors: string[] = []
  const warnings: string[] = []

  // Project
  if (!isNonEmpty(config.project?.title)) errors.push('project.title is required.')
  if (!isNonEmpty(config.project?.tagline)) errors.push('project.tagline is required.')
  if (!isRealDate(config.project?.date)) {
    errors.push('project.date must be a real date written as YYYY-MM-DD.')
  }
  if (!isValidTimeZone(config.project?.timeZone)) {
    errors.push('project.timeZone is not a valid time zone (expected Asia/Kolkata).')
  }

  // Couple
  if (!isNonEmpty(config.couple?.bride?.displayName)) {
    errors.push('couple.bride.displayName is required.')
  }
  if (!isNonEmpty(config.couple?.groom?.displayName)) {
    errors.push('couple.groom.displayName is required.')
  }
  if (config.couple?.groom?.fullName === null) {
    warnings.push("Groom's full name is still to be confirmed: the site uses the display name only.")
  }

  // Events
  checkEvent('ceremony', config.events?.ceremony, errors, warnings)
  checkEvent('reception', config.events?.reception, errors, warnings)

  // Languages
  const languages = config.languages
  if (!languages?.available?.includes(languages?.default)) {
    errors.push('languages.default must be one of languages.available.')
  }
  if (languages?.telugu?.translationStatus?.startsWith('DRAFT')) {
    warnings.push('The Telugu text is still a draft and needs family review before publishing.')
  }
  if (languages?.telugu?.familyInvitation === null) {
    warnings.push('The Telugu family invitation wording has not been written yet.')
  }

  // Scripture
  if (config.scripture?.translation === null) {
    warnings.push('The Bible translation has not been approved: do not publish the verse text yet.')
  }

  // Countdown
  const cd = config.countdown
  if (cd?.enabled) {
    if (!isRealDate(cd.targetDate)) {
      errors.push('countdown.targetDate must be a real date written as YYYY-MM-DD.')
    }
    if (typeof cd.targetTime !== 'string' || !TIME_HMS_RE.test(cd.targetTime)) {
      errors.push('countdown.targetTime must be 24-hour HH:MM:SS, for example 10:30:00.')
    }
    if (!isValidTimeZone(cd.timeZone)) {
      errors.push('countdown.timeZone is not a valid time zone.')
    }
    if (cd.targetTimeStatus?.startsWith('PROVISIONAL')) {
      warnings.push('The countdown targets provisional midnight IST until the ceremony time is confirmed.')
    }
  }

  // Music
  const music = config.features?.music
  if (music?.enabled && (!isNonEmpty(music.audioPath) || !music.licenseConfirmed)) {
    errors.push('features.music cannot be enabled without an audioPath and licenseConfirmed set to true.')
  }
  if (music?.autoplay) {
    errors.push('features.music.autoplay must stay false: audible autoplay is not allowed.')
  }

  // Live stream (YouTube)
  const live = config.features?.liveStream
  if (live?.enabled) {
    if (!isYouTubeUrl(live.youtubeUrl)) {
      errors.push(
        'features.liveStream is enabled but youtubeUrl is missing or is not a youtube.com / youtu.be link that starts with https://',
      )
    } else if (!getYouTubeVideoId(live.youtubeUrl)) {
      warnings.push(
        'The live stream link has no video id, so the site will show a button that opens YouTube instead of an on-page player.',
      )
    }
  }

  // Photo album (Google Photos)
  const album = config.features?.photoAlbum
  if (album?.enabled && !isGooglePhotosUrl(album.url)) {
    errors.push(
      'features.photoAlbum is enabled but url is missing or is not a Google Photos link (photos.app.goo.gl or photos.google.com) that starts with https://',
    )
  }

  // Photos
  const photos = config.design?.optionalFamilyPhotos
  if (photos && photos.items.length > photos.maximumCount) {
    errors.push(`Too many family photos: the maximum is ${photos.maximumCount}.`)
  }
  if (config.design?.stockPhotographyAllowed) {
    errors.push('design.stockPhotographyAllowed must stay false.')
  }

  // Privacy
  if (config.privacy?.familyHomeAddressIncluded !== false) {
    errors.push('privacy.familyHomeAddressIncluded must be false.')
  }
  if (config.privacy?.familyHomeMapsLinkIncluded !== false) {
    errors.push('privacy.familyHomeMapsLinkIncluded must be false.')
  }
  if (config.privacy?.analyticsEnabled) {
    errors.push('privacy.analyticsEnabled must stay false unless analytics is explicitly approved.')
  }
  for (const contact of config.families?.brideSide?.contacts ?? []) {
    if (contact.phone && !contact.publiclyDisplay) {
      warnings.push(
        `"${contact.label}" has a phone number in this file but publiclyDisplay is false. The number would still be visible in the published code. Remove it.`,
      )
    }
  }

  return { errors, warnings }
}