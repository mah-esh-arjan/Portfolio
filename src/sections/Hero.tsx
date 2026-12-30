import { siGithub } from 'simple-icons'
import { personal } from '../data/portfolio'

export default function Hero() {
  return (
    <section className="hero py-20 md:py-28">
      <p className="meta mb-4">{personal.tagline}</p>
      <h1 className="hero-name text-5xl md:text-7xl mb-3" aria-label={personal.name}>
        {personal.name.split(' ').map((word, w, words) => {
          const offset = words.slice(0, w).join('').length
          return (
            <span key={word} aria-hidden="true">
              <span className="inline-block">
                {[...word].map((letter, i) => (
                  <span key={i} className="letter" style={{ '--i': offset + i } as React.CSSProperties}>
                    {letter}
                  </span>
                ))}
              </span>{' '}
            </span>
          )
        })}
      </h1>
      <p className="font-heading font-semibold text-xl md:text-2xl muted mb-6">{personal.title}</p>
      <p className="muted mb-8">{personal.summary}</p>
      <div className="flex flex-wrap gap-2 sm:gap-3">
        <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="btn gap-2 px-3 sm:px-5">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
            <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.500 22h17a1.500 1.500 0 001.500-1.500v-17A1.500 1.500 0 0020.500 2zM8 19H5v-9h3zM6.500 8.250A1.750 1.750 0 118.300 6.500a1.780 1.780 0 01-1.800 1.750zM19 19h-3v-4.740c0-1.420-.600-1.930-1.380-1.930A1.740 1.740 0 0013 14.190V19h-3v-9h2.900v1.300a3.110 3.110 0 012.700-1.400c1.550 0 3.360.860 3.360 3.660z" />
          </svg>
          LinkedIn
        </a>
        <a href={personal.github} target="_blank" rel="noopener noreferrer" className="btn gap-2 px-3 sm:px-5">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
            <path d={siGithub.path} />
          </svg>
          GitHub
        </a>
        <a href={personal.cv} download className="btn btn-primary gap-2 px-3 sm:px-5" aria-label="Download CV">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8zM14 3v5h5M9 13h6M9 17h6" />
          </svg>
          CV
        </a>
      </div>
    </section>
  )
}
