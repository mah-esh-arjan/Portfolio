import { personal } from '../data/portfolio'

export default function Hero() {
  return (
    <section className="hero py-20 md:py-28">
      <p className="meta mb-4">{personal.tagline}</p>
      <h1 className="text-5xl md:text-7xl mb-3">{personal.name}</h1>
      <p className="font-heading font-semibold text-xl md:text-2xl muted mb-6">{personal.title}</p>
      <p className="muted mb-8">{personal.summary}</p>
      <div className="flex flex-wrap gap-3">
        <a href={`mailto:${personal.email}`} className="btn btn-primary">Get in touch</a>
        <a href={personal.github} target="_blank" rel="noopener noreferrer" className="btn">GitHub</a>
      </div>
    </section>
  )
}
