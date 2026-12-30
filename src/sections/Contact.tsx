import Section from '../components/Section'
import { personal } from '../data/portfolio'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="muted mb-6">Have a role or a project in mind? Send me a message.</p>
      <a href={`mailto:${personal.email}`} className="btn btn-primary mb-8">Email me</a>
      <ul className="space-y-1">
        <li><a className="link" href={`mailto:${personal.email}`}>{personal.email}</a></li>
        <li><a className="link meta" href={`tel:${personal.phone}`}>{personal.phone}</a></li>
        <li className="muted">{personal.location}</li>
      </ul>
    </Section>
  )
}
