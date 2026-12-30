import { useEffect, useState } from 'react'
import { personal } from '../data/portfolio'
import type { Theme } from '../hooks/useTheme'

const links = ['Experience', 'Projects', 'Skills', 'About', 'Contact']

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
    <header
      className="sticky top-0 z-10"
      style={{ background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-subtle)' }}
    >
      <nav className="max-w-4xl mx-auto px-6 py-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a href="#top" className="font-heading font-bold text-lg mr-auto" aria-label={`${personal.name}, back to top`}>
          MM
        </a>

        <div className="order-last w-full flex justify-between gap-2 overflow-x-auto sm:order-none sm:w-auto sm:gap-5">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="nav-link"
              aria-current={active === link ? 'true' : undefined}
            >
              {link}
            </a>
          ))}
        </div>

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
      </nav>
    </header>
  )
}
