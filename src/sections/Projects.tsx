import Section from '../components/Section'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <Section id="projects" title="Selected work">
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => {
          const Card = project.url ? 'a' : 'div'
          const link = project.url
            ? { href: project.url, target: '_blank', rel: 'noopener noreferrer' }
            : { tabIndex: 0 }

          return (
            <Card key={project.name} {...link} className="card site flex flex-col">
              <p className="meta mb-2">{project.kind}</p>
              <h3 className="text-xl mb-3">{project.name}{project.url && ' ↗'}</h3>
              <p className="muted mb-5">{project.desc}</p>
              <p className="meta mt-auto">{project.url ? new URL(project.url).hostname : project.note}</p>
              <img src={project.image} alt="" loading="lazy" className="site-preview" />
            </Card>
          )
        })}
      </div>
    </Section>
  )
}
