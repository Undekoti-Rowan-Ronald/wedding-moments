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

export default function TeluguInvitation() {
  return (
    <main lang="te">
      <Hero language="te" />
      <Scripture language="te" />
      <FamilyInvitation language="te" />
      <Couple language="te" />
      <FamilyPhotos language="te" />
      <Countdown language="te" />
      <Venue language="te" kind="ceremony" />
      <Venue language="te" kind="reception" />
      <Programme language="te" />
      <LiveStream language="te" />
      <PhotoAlbum language="te" />
      <Activities language="te" />
      <Closing language="te" />
    </main>
  )
}