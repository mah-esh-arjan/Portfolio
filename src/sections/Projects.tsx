import Section from '../components/Section'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <Section id="projects" title="Selected work">
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="card flex flex-col">
            <p className="meta mb-2">{project.period}</p>
            <h3 className="text-xl mb-1">{project.title}</h3>
            <p className="text-sm muted mb-4">{project.context}</p>
            <p className="muted mb-5">{project.desc}</p>
            <ul className="flex flex-wrap gap-2 mt-auto">
              {project.tags.map((tag) => (
                <li key={tag} className="tag">{tag}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
