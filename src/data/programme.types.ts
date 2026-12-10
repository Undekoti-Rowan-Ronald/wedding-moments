export interface ProgrammeSong {
  title?: string | null
  performer?: string | null
  lyrics?: string | null
  /** Lyrics are shown only when this is true: you supplied them or hold the rights. */
  lyricsProvided?: boolean
}

export interface ProgrammeVerse {
  heading?: string | null
  reference?: string | null
  text?: string | null
  translation?: string | null
  /** Verse text is shown only when this is true AND a translation name is given. */
  approved?: boolean
}

export interface ProgrammeActivity {
  enabled?: boolean
  order?: number
  title: string
  teluguTitle?: string | null
  person?: string | null
  time?: string | null
  description?: string | null
  teluguDescription?: string | null
  notes?: string | null
  song?: ProgrammeSong
  verse?: ProgrammeVerse
}

export interface ProgrammeSheetConfig {
  enabled: boolean
  activities: ProgrammeActivity[]
}

export interface ProgrammeConfig {
  enabled: boolean
  subtitle: string
  teluguSubtitle?: string | null
  ceremony: ProgrammeSheetConfig
  reception: ProgrammeSheetConfig
}

export interface VenuePhoto {
  enabled: boolean
  path: string | null
  alt: string
  credit: string | null
  /** Real pixel size of the file, so the page can reserve space while it loads. */
  width?: number | null
  height?: number | null
  /** Which part stays visible if a tall photo is trimmed, for example "50% 20%". */
  position?: string | null
}

export interface VenuePhotosConfig {
  ceremony: VenuePhoto
}