import Section from '../components/Section'
import { experiences } from '../data/portfolio'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="flex flex-col gap-4">
        {experiences.map((exp) => (
          <article key={exp.period} className="card">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-xl">{exp.role}</h3>
              <span className="meta">{exp.period}</span>
            </div>
            <p className="muted mb-4">{exp.company}</p>
            <ul className="list-disc pl-5 space-y-1 muted marker:text-[var(--border-subtle)]">
              {exp.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
