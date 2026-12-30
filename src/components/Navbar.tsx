import { useEffect, useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { personal } from '../data/portfolio'
import type { Theme } from '../hooks/useTheme'

const links = ['Experience', 'Projects', 'Skills', 'About', 'Contact']

// Shown instead of the text labels on small screens
const icons: Record<string, string> = {
  Experience: 'M4 8h16v11H4zM9 8V5h6v3',
  Projects: 'M3 6h6l2 2h10v11H3z',
  Skills: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  About: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 20c1-4 4-6 8-6s7 2 8 6',
  Contact: 'M3 6h18v12H3zM3 7l9 6 9-6',
}

interface Props {
  theme: Theme
  onToggle: () => void
}

export default function Navbar({ theme, onToggle }: Props) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2
      const passed = links.filter((link) => {
        const section = document.getElementById(link.toLowerCase())
        return section && section.getBoundingClientRect().top <= window.innerHeight / 3
      })
      setActive(atBottom ? links[links.length - 1] : (passed[passed.length - 1] ?? ''))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-10 px-3 py-3 pointer-events-none">
      <MotionConfig reducedMotion="user">
        <motion.nav layoutRoot className="nav-bar">
          <a href="#top" className="font-heading font-bold px-2 sm:px-3" aria-label={`${personal.name}, back to top`}>
            MM
          </a>

          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="nav-link"
              aria-label={link}
              aria-current={active === link ? 'true' : undefined}
            >
              {active === link && (
                <motion.span
                  layoutId="nav-lamp"
                  className="nav-lamp"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <svg viewBox="0 0 24 24" className="relative w-5 h-5 sm:hidden" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={icons[link]} />
              </svg>
              <span className="relative hidden sm:inline">{link}</span>
            </a>
          ))}

        <button
          type="button"
          role="switch"
          aria-checked={theme === 'dark'}
          aria-label="Dark mode"
          onClick={onToggle}
          className="theme-switch"
        >
          <span className="theme-switch-thumb">
            <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </span>
        </button>
        </motion.nav>
      </MotionConfig>
    </header>
  )
}
