import Section from '../components/Section'
import { personal } from '../data/portfolio'

function Icon({ path, className = 'w-5 h-5' }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

const MAIL = 'M3 6h18v12H3zM3 7l9 6 9-6'
const PHONE = 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z'
const PIN = 'M12 21c-4-4-7-7.500-7-11a7 7 0 0114 0c0 3.500-3 7-7 11zM12 12.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="muted mb-6">Have a role or a project in mind? Send me a message.</p>
      <a href={`mailto:${personal.email}`} className="btn btn-primary gap-2 mb-8">
        <Icon path={MAIL} />
        Email me
      </a>
      <ul className="space-y-3">
        <li className="flex items-center gap-3">
          <Icon path={MAIL} />
          <a className="link" href={`mailto:${personal.email}`}>{personal.email}</a>
        </li>
        <li className="flex items-center gap-3">
          <Icon path={PHONE} />
          <a className="link meta" href={`tel:${personal.phone}`}>{personal.phone}</a>
        </li>
        <li className="flex items-center gap-3 muted">
          <Icon path={PIN} />
          {personal.location}
        </li>
      </ul>
    </Section>
  )
}
