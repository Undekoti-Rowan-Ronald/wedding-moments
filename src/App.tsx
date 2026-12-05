import { useState } from 'react'
import './styles/language.css'
import './styles/opening.css'

import EnvelopeOpening from './components/EnvelopeOpening'
import LanguageSelect from './components/LanguageSelect'
import LanguageSwitcher from './components/LanguageSwitcher'
import MusicPlayer from './components/MusicPlayer'
import { weddingConfig } from './data/weddingConfig'
import { useLanguage } from './hooks/useLanguage'
import EnglishInvitation from './pages/English/EnglishInvitation'
import TeluguInvitation from './pages/Telugu/TeluguInvitation'

const OPENED_KEY = 'undekoti-opened'

function wasAlreadyOpened(): boolean {
  try {
    return window.sessionStorage.getItem(OPENED_KEY) === 'yes'
  } catch {
    return false
  }
}

function App() {
  const { language, setLanguage } = useLanguage()
  const [opened, setOpened] = useState<boolean>(wasAlreadyOpened)

  function handleFinish() {
    setOpened(true)
    try {
      window.sessionStorage.setItem(OPENED_KEY, 'yes')
    } catch {
      // Ignore: the opening may simply play again after a refresh.
    }
    window.scrollTo({ top: 0 })
  }

  if (language === null) {
    return <LanguageSelect onChoose={setLanguage} />
  }

  return (
    <>
      {weddingConfig.features.languageSwitcher && (
        <LanguageSwitcher current={language} onChange={setLanguage} />
      )}
      {!opened && <EnvelopeOpening language={language} onFinish={handleFinish} />}
      <div className={opened ? 'page is-revealed' : 'page'}>
        {language === 'te' ? <TeluguInvitation /> : <EnglishInvitation />}
      </div>
      {opened && <MusicPlayer language={language} />}
    </>
  )
}

export default App