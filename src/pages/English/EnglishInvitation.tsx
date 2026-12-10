import Activities from '../../sections/Activities'
import Closing from '../../sections/Closing'
import Countdown from '../../sections/Countdown'
import Couple from '../../sections/Couple'
import FamilyInvitation from '../../sections/FamilyInvitation'
import FamilyPhotos from '../../sections/FamilyPhotos'
import Hero from '../../sections/Hero'
import LiveStream from '../../sections/LiveStream'
import PhotoAlbum from '../../sections/PhotoAlbum'
import Programme from '../../sections/Programme'
import Scripture from '../../sections/Scripture'
import Venue from '../../sections/Venue'

export default function EnglishInvitation() {
  return (
    <main>
      <Hero language="en" />
      <Scripture language="en" />
      <FamilyInvitation language="en" />
      <Couple language="en" />
      <FamilyPhotos language="en" />
      <Countdown language="en" />
      <Venue language="en" kind="ceremony" />
      <Venue language="en" kind="reception" />
      <Programme language="en" />
      <LiveStream language="en" />
      <PhotoAlbum language="en" />
      <Activities language="en" />
      <Closing language="en" />
    </main>
  )
}