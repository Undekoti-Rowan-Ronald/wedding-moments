const YOUTUBE_HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be']
const GOOGLE_PHOTOS_HOSTS = ['photos.app.goo.gl', 'photos.google.com']

function parseHttps(value: unknown): URL | null {
  if (typeof value !== 'string') return null
  try {
    const url = new URL(value.trim())
    return url.protocol === 'https:' ? url : null
  } catch {
    return null
  }
}

export function isYouTubeUrl(value: unknown): boolean {
  const url = parseHttps(value)
  return url !== null && YOUTUBE_HOSTS.includes(url.hostname.toLowerCase())
}

export function isGooglePhotosUrl(value: unknown): boolean {
  const url = parseHttps(value)
  return url !== null && GOOGLE_PHOTOS_HOSTS.includes(url.hostname.toLowerCase())
}

/** Returns the 11-character video id from a YouTube video or live link, or null if there isn't one. */
export function getYouTubeVideoId(value: unknown): string | null {
  const url = parseHttps(value)
  if (!url) return null
  const host = url.hostname.toLowerCase()
  if (!YOUTUBE_HOSTS.includes(host)) return null

  let id: string | null = null
  if (host === 'youtu.be') {
    id = url.pathname.slice(1).split('/')[0]
  } else if (url.pathname === '/watch') {
    id = url.searchParams.get('v')
  } else {
    const match = url.pathname.match(/^\/(live|embed|shorts)\/([\w-]{11})/)
    if (match) id = match[2]
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null
}