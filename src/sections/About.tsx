import Section from '../components/Section'
import { education } from '../data/portfolio'

export default function About() {
  return (
    <Section id="about" title="About">
      <p className="muted mb-4">
        I started mainly with Laravel. Today most of my work is in React and TypeScript, with Java for CRUD APIs.
      </p>
      <p className="muted mb-8">
        Along the way I have worked in a monorepo, written tests that run in Jenkins pipelines, and picked up Docker,
        Nginx and CDNs. I am now learning Java microservices.
      </p>
      <div className="card">
        <p className="meta mb-2">{education.period}</p>
        <h3 className="text-lg">{education.degree}</h3>
        <p className="muted">{education.school}</p>
      </div>
    </Section>
  )
}
