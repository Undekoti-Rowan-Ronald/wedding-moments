import type { Language } from '../hooks/useLanguage'

export interface UiText {
  openInvitation: string
  skip: string
  youAreInvited: string
  envelopeLabel: string
  weddingInvitation: string
  with: string
  scripture: string
  theInvitation: string
  daughterOf: string
  sonOf: string
  theCouple: string
  theBride: string
  theGroom: string
  countdownLabel: string
  countingDownTo: string
  days: string
  hours: string
  minutes: string
  seconds: string
  daysToGo: string
  countdownDone: string
  theCeremony: string
  theReception: string
  dateLabel: string
  timeLabel: string
  venueLabel: string
  getDirections: string
  addToCalendar: string
  playMusic: string
  pauseMusic: string
  withGratitude: string
  thankYou: string
  blessing: string
  signOff: string
  shareWhatsApp: string
  shareMessage: string
}

// Telugu labels and ALL closing wording are DRAFTS: they need family review before publishing.
export const uiText: Record<Language, UiText> = {
  en: {
    openInvitation: 'Open Invitation',
    skip: 'Skip',
    youAreInvited: 'You are invited',
    envelopeLabel: 'Wedding invitation envelope',
    weddingInvitation: 'Wedding Invitation',
    with: 'with',
    scripture: 'Scripture',
    theInvitation: 'The Invitation',
    daughterOf: 'Daughter of',
    sonOf: 'Son of',
    theCouple: 'The Couple',
    theBride: 'The Bride',
    theGroom: 'The Groom',
    countdownLabel: 'Counting Down',
    countingDownTo: 'Counting down to',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    daysToGo: 'days to go',
    // English wording comes from wedding.config.json -> countdown.completionMessage
    countdownDone: '',
    theCeremony: 'The Wedding Ceremony',
    theReception: 'The Reception',
    dateLabel: 'Date',
    timeLabel: 'Time',
    venueLabel: 'Venue',
    getDirections: 'Get Directions',
    addToCalendar: 'Add to Calendar',
    playMusic: 'Play music',
    pauseMusic: 'Pause music',
    withGratitude: 'With Gratitude',
    thankYou:
      'Thank you for your love, your prayers and your presence. We look forward to celebrating this blessed day with you.',
    blessing: 'May God’s grace and peace be with you and your family always.',
    signOff: 'With love, the Undekoti Family',
    shareWhatsApp: 'Share on WhatsApp',
    shareMessage:
      'You are warmly invited to The Undekoti Wedding: A Celebration of Love, Faith & Togetherness. 3 February 2027.',
  },
  te: {
    openInvitation: 'ఆహ్వానాన్ని తెరవండి',
    skip: 'దాటవేయండి',
    youAreInvited: 'మీకు ఆహ్వానం',
    envelopeLabel: 'వివాహ ఆహ్వాన కవరు',
    weddingInvitation: 'వివాహ ఆహ్వానం',
    with: 'తో',
    scripture: 'లేఖనం',
    theInvitation: 'ఆహ్వానం',
    daughterOf: 'కుమార్తె',
    sonOf: 'కుమారుడు',
    theCouple: 'వధూవరులు',
    theBride: 'వధువు',
    theGroom: 'వరుడు',
    countdownLabel: 'కౌంట్‌డౌన్',
    countingDownTo: 'ఇంకా మిగిలిన సమయం:',
    days: 'రోజులు',
    hours: 'గంటలు',
    minutes: 'నిమిషాలు',
    seconds: 'సెకన్లు',
    daysToGo: 'రోజులు మిగిలి ఉన్నాయి',
    countdownDone:
      'ఈ రోజు మనం ఒక అందమైన ఆరంభాన్ని జరుపుకుంటున్నాము. మా ఆనందంలో భాగమైనందుకు ధన్యవాదాలు.',
    theCeremony: 'వివాహ వేడుక',
    theReception: 'రిసెప్షన్',
    dateLabel: 'తేదీ',
    timeLabel: 'సమయం',
    venueLabel: 'వేదిక',
    getDirections: 'దారి చూపించు',
    addToCalendar: 'క్యాలెండర్‌లో చేర్చండి',
    playMusic: 'సంగీతం ప్లే చేయండి',
    pauseMusic: 'సంగీతం ఆపండి',
    withGratitude: 'కృతజ్ఞతతో',
    thankYou:
      'మీ ప్రేమకు, ప్రార్థనలకు మరియు మీ రాకకు ధన్యవాదాలు. ఈ ఆశీర్వాదభరిత దినాన్ని మీతో కలిసి జరుపుకోవాలని ఎదురుచూస్తున్నాము.',
    blessing: 'దేవుని కృపా సమాధానాలు మీతో, మీ కుటుంబంతో ఎల్లప్పుడూ ఉండును గాక.',
    signOff: 'ప్రేమతో, ఉండేకోటి కుటుంబం',
    shareWhatsApp: 'వాట్సాప్‌లో షేర్ చేయండి',
    shareMessage:
      'ది ఉండేకోటి వివాహ మహోత్సవానికి మీకు ఆత్మీయ ఆహ్వానం: ప్రేమ, విశ్వాసం మరియు ఆత్మీయతల వేడుక. 3 ఫిబ్రవరి 2027.',
  },
}