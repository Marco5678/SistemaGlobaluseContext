import { AdminPanel } from './components/AdminPanel'
import { ProfileCard } from './components/ProfileCard'
import { SettingsPanel } from './components/SettingsPanel'
import { SummaryCards } from './components/SummaryCards'
import { useAppContext } from './context/useAppContext'
import './styles/App.css'

function App() {
  const { theme, translations } = useAppContext()

  return (
    <main className={`app app--${theme}`}>
      <section className="app__header">
        <div>
          <span className="app__eyebrow">React + useContext</span>
          <h1>{translations.title}</h1>
          <p>{translations.subtitle}</p>
        </div>
      </section>

      <SummaryCards />

      <section className="app__grid">
        <SettingsPanel />
        <ProfileCard />
        <AdminPanel />
      </section>
    </main>
  )
}

export default App
