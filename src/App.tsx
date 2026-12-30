import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
import { personal } from './data/portfolio'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <div id="top">
      <Navbar theme={theme} onToggle={toggle} />
      <main className="max-w-4xl mx-auto px-6">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="max-w-4xl mx-auto px-6 py-8" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <p className="meta">© {new Date().getFullYear()} {personal.name}</p>
      </footer>
    </div>
  )
}
