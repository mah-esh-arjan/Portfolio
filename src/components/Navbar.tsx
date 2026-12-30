import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MagneticButton from './MagneticButton'
import type { Theme } from '../hooks/useTheme'

const links = ['About', 'Experience', 'Projects', 'Skills', 'Contact']

interface Props {
  theme: Theme
  onToggle: () => void
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

export default function Navbar({ theme, onToggle }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
  }

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-300"
      style={scrolled ? {
        background: 'var(--nav-bg)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
      } : {}}
    >
      {/* Logo */}
      <MagneticButton onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="text-lg font-bold tracking-tight" style={{ color: 'var(--ink)' }}>
          MM<span style={{ color: 'var(--accent)' }}>.</span>
        </span>
      </MagneticButton>

      {/* Nav links */}
      <div className="flex items-center gap-1">
        {links.map((link) => (
          <MagneticButton key={link} onClick={() => scrollTo(link)}>
            <span
              className="relative px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200"
              style={{ color: active === link ? 'var(--accent)' : 'var(--ink2)' }}
            >
              {link}
              <AnimatePresence>
                {active === link && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-md"
                    style={{ background: 'var(--accent-bg)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </AnimatePresence>
            </span>
          </MagneticButton>
        ))}
      </div>

      {/* Right side: theme toggle + hire me */}
      <div className="flex items-center gap-3">
        {/* Theme toggle */}
        <motion.button
          onClick={onToggle}
          whileTap={{ scale: 0.9 }}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200"
          style={{
            border: '1px solid var(--border)',
            background: 'var(--surface)',
            color: 'var(--ink2)',
          }}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </motion.span>
          </AnimatePresence>
        </motion.button>

        {/* Hire Me */}
        <MagneticButton
          href="mailto:mah.dot98@gmail.com"
          className="px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200"
          style={{
            border: '1px solid var(--accent)',
            color: 'var(--accent)',
          } as React.CSSProperties}
        >
          Hire Me
        </MagneticButton>
      </div>
    </motion.nav>
  )
}
