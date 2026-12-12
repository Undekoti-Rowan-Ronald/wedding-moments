export interface ContactEntry {
  label: string
  phone: string | null
  whatsapp: boolean
  publiclyDisplay: boolean
}

export interface EventDetails {
  name: string
  teluguName?: string | null
  date: string
  time: string | null
  timeStatus: string
  venueName: string
  teluguVenueName?: string | null
  address: string
  teluguAddress?: string | null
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
      teluguQualification?: string | null
      profession: string | null
      teluguProfession?: string | null
    }
    groom: {
      displayName: string
      teluguName?: string | null
      fullName: string | null
      fullNameStatus: string
      qualification: string | null
      teluguQualification?: string | null
      profession: string | null
      teluguProfession?: string | null
      designation: string | null
      teluguDesignation?: string | null
      organization: string | null
      teluguOrganization?: string | null
    }
  }
  families: {
    brideSide: {
      father: string
      teluguFather?: string | null
      mother: string
      teluguMother?: string | null
      brother: string | null
      contacts: ContactEntry[]
    }
    groomSide: {
      father: string
      teluguFather?: string | null
      mother: string
      teluguMother?: string | null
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
    /** Two letters shown on the wax seal: the English pair and the Telugu pair. */
    monogram?: {
      enabled: boolean
      latin: string[]
      telugu: string[]
    }
    optionalFamilyPhotos: {
      enabled: boolean
      maximumCount: number
      items: string[]
    }
    venuePhotos?: import('./programme.types').VenuePhotosConfig
    illustrations: string[]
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
      wordSearch: {
        enabled: boolean
        words: string[]
        /** Telugu words with a hyphen between each akshara, for example "వి-వా-హం". */
        teluguWords?: string[]
      }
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
