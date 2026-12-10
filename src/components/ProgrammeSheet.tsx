import Reveal from './Reveal'
import { FloralDivider } from './Illustrations'
import type { ProgrammeActivity } from '../data/programme.types'
import type { Language } from '../hooks/useLanguage'
import { textOrNull } from '../utils/programme'
import { formatClockTime } from '../utils/formatTime'
import '../styles/programme.css'

// Telugu wording is a DRAFT: it needs family review before publishing.
const labels = {
  en: {
    ceremonyKicker: 'Order of Service',
    ceremonyTitle: 'Church Wedding',
    receptionKicker: 'Reception Programme',
    receptionTitle: 'Wedding Reception',
    soon: 'Programme details will be announced soon.',
    song: 'Song',
    viewLyrics: 'View lyrics',
    scripture: 'Scripture',
  },
  te: {
    ceremonyKicker: 'ఆరాధనా క్రమం',
    ceremonyTitle: 'చర్చి వివాహం',
    receptionKicker: 'రిసెప్షన్ కార్యక్రమం',
    receptionTitle: 'వివాహ రిసెప్షన్',
    soon: 'కార్యక్రమ వివరాలు త్వరలో తెలియజేయబడతాయి.',
    song: 'పాట',
    viewLyrics: 'పాట సాహిత్యం చూడండి',
    scripture: 'లేఖనం',
  },
} as const

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/

interface ItemProps {
  activity: ProgrammeActivity
  language: Language
}

function ProgrammeItem({ activity, language }: ItemProps) {
  const text = labels[language]
  const isTelugu = language === 'te'

  const teluguTitle = textOrNull(activity.teluguTitle)
  const title = isTelugu && teluguTitle ? teluguTitle : activity.title
  const titleLang = isTelugu && teluguTitle ? 'te' : 'en'

  const teluguDescription = textOrNull(activity.teluguDescription)
  const description = isTelugu && teluguDescription ? teluguDescription : textOrNull(activity.description)
  const descriptionLang = isTelugu && teluguDescription ? 'te' : undefined

  const person = textOrNull(activity.person)
  const notes = textOrNull(activity.notes)
  const time = activity.time && TIME_RE.test(activity.time) ? formatClockTime(activity.time, language) : null

  // Songs: lyrics appear only when the family has confirmed they supplied them or hold the rights
  const song = activity.song
  const songTitle = textOrNull(song?.title)
  const performer = textOrNull(song?.performer)
  const lyrics = song && song.lyricsProvided === true ? textOrNull(song.lyrics) : null

  // Scripture: the verse text appears only when approved AND a translation name is given
  const verse = activity.verse
  const reference = textOrNull(verse?.reference)
  const translation = textOrNull(verse?.translation)
  const verseHeading = textOrNull(verse?.heading)
  const verseText = verse && verse.approved === true && translation ? textOrNull(verse.text) : null

  return (
    <li className="prog-item">
      {time && <p className="prog-item__time">{time}</p>}
      <h4 className="prog-item__title" lang={titleLang}>
        {title}
      </h4>
      {person && <p className="prog-item__person">{person}</p>}
      {description && (
        <p className="prog-item__text" lang={descriptionLang}>
          {description}
        </p>
      )}

      {songTitle && (
        <p className="prog-item__song">
          {text.song}: <span>{songTitle}</span>
          {performer ? ` — ${performer}` : ''}
        </p>
      )}
      {lyrics && (
        <details className="prog-more">
          <summary>{text.viewLyrics}</summary>
          <p className="prog-lyrics">{lyrics}</p>
        </details>
      )}

      {verseText ? (
        <details className="prog-more">
          <summary>{verseHeading ?? text.scripture}</summary>
          <blockquote className="prog-verse">
            <p className="prog-verse__text">“{verseText}”</p>
            <p className="prog-verse__ref">
              {reference}
              {translation ? ` (${translation})` : ''}
            </p>
          </blockquote>
        </details>
      ) : (
        reference && (
          <p className="prog-item__ref">
            {text.scripture}: {reference}
          </p>
        )
      )}

      {notes && <p className="prog-item__notes">{notes}</p>}
    </li>
  )
}

interface SheetProps {
  language: Language
  kind: 'ceremony' | 'reception'
  activities: ProgrammeActivity[]
}

export default function ProgrammeSheet({ language, kind, activities }: SheetProps) {
  const text = labels[language]
  const kicker = kind === 'ceremony' ? text.ceremonyKicker : text.receptionKicker
  const heading = kind === 'ceremony' ? text.ceremonyTitle : text.receptionTitle

  return (
    <Reveal>
      <article className={`prog-sheet prog-sheet--${kind}`} aria-labelledby={`prog-${kind}-title`}>
        <p className="prog-sheet__kicker">{kicker}</p>
        <h3 id={`prog-${kind}-title`} className="prog-sheet__title">
          {heading}
        </h3>

        {kind === 'ceremony' ? (
          <svg className="prog-sheet__cross" viewBox="0 0 40 40" aria-hidden="true">
            <path
              d="M20 6 V34 M11 15 H29"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <FloralDivider className="prog-sheet__ornament" />
        )}

        {activities.length === 0 ? (
          <p className="prog-sheet__soon">{text.soon}</p>
        ) : (
          <ol className="prog-list">
            {activities.map((activity, index) => (
              <ProgrammeItem key={`${activity.order ?? 0}-${index}`} activity={activity} language={language} />
            ))}
          </ol>
        )}
      </article>
    </Reveal>
  )
}