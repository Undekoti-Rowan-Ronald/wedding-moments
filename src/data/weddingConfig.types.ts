export interface ContactEntry {
  label: string
  phone: string | null
  whatsapp: boolean
  publiclyDisplay: boolean
}

export interface EventDetails {
  name: string
  date: string
  time: string | null
  timeStatus: string
  venueName: string
  address: string
  mapsUrl: string
}

export interface WeddingConfig {
  project: {
    title: string
    tagline: string
    invitationPerspective: string
    invitingFamily: string
    weddingType: string
    date: string
    timeZone: string
    hosting: {
      provider: string
      customDomain: string | null
      repositoryName: string
    }
  }
  couple: {
    bride: {
      displayName: string
      teluguName?: string | null
      fullNameConfirmed: boolean
      qualification: string | null
      profession: string | null
    }
    groom: {
      displayName: string
      teluguName?: string | null
      fullName: string | null
      fullNameStatus: string
      qualification: string | null
      profession: string | null
      designation: string | null
      organization: string | null
    }
  }
  families: {
    brideSide: {
      father: string
      mother: string
      brother: string | null
      contacts: ContactEntry[]
    }
    groomSide: {
      father: string
      mother: string
    }
  }
  events: {
    ceremony: EventDetails
    reception: EventDetails
  }
  languages: {
    default: string
    available: string[]
    mode: string
    english: {
      invitationHeading: string
      tagline: string
      openingLine: string
      familyInvitation: string | null
      pendingTimeLabel: string
    }
    telugu: {
      invitationHeading: string
      tagline: string
      openingLine?: string | null
      familyInvitation: string | null
      translationStatus: string
      pendingTimeLabel: string
    }
  }
  scripture: {
    reference: string
    translation: string | null
    translationStatus: string
    proposedEnglishText: string
    teluguReference: string | null
    teluguText: string | null
    teluguTranslation: string | null
    teluguStatus: string
    publishOnlyAfterTextAndTranslationAreVerified: boolean
  }
  countdown: {
    enabled: boolean
    timeZone: string
    targetDate: string
    targetTime: string
    targetTimeStatus: string
    showDays: boolean
    showHours: boolean
    showMinutes: boolean
    showSeconds: boolean
    completionMessage: string
  }
  design: {
    direction: string
    palette: Record<string, string>
    photographyPolicy: string
    stockPhotographyAllowed: boolean
    churchPhotoDisplay: boolean
    optionalFamilyPhotos: {
      enabled: boolean
      maximumCount: number
      items: string[]
    }
    
   illustrations: string[]
venuePhotos?: import('./programme.types').VenuePhotosConfig
fonts: {
  latinHeading: string
  latinBody: string
  telugu: string
}
  }
  features: {
    rsvp: { enabled: boolean }
    music: {
      enabled: boolean
      autoplay: boolean
      type: string
      audioPath: string | null
      licenseConfirmed: boolean
    }
    liveStream: {
      enabled: boolean
      youtubeUrl: string | null
    }
    photoAlbum: {
      enabled: boolean
      url: string | null
      guestsCanAdd: boolean
    }
      games: {
      wordSearch: { enabled: boolean; words: string[] }
      memoryMatch: { enabled: boolean }
    }
    languageSwitcher: boolean
    whatsappShare: boolean
    qrCode: { enabled: boolean }
    calendarLinks: {
      enabled: boolean
      requireConfirmedEventTime: boolean
    }
    familyContactLinks: {
      enabled: boolean
      requireExplicitPublicApproval: boolean
    }
  }
  privacy: {
    familyHomeAddressIncluded: boolean
    familyHomeMapsLinkIncluded: boolean
    publishPhoneNumbers: boolean
    publishFamilyPhotosOnlyWithApproval: boolean
    analyticsEnabled: boolean
  }
  pendingInformation: string[]
  programme?: import('./programme.types').ProgrammeConfig
}