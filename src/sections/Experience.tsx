import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import Section from '../components/Section'
import SkillIcon from '../components/SkillIcon'
import { experiences } from '../data/portfolio'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// "Jul 2025 – Present" -> "1 yr 6 mos", counting both the first and last month
function duration(period: string) {
  const [start, end] = period.split(' – ').map((part) => {
    if (part === 'Present') {
      const now = new Date()
      return now.getFullYear() * 12 + now.getMonth()
    }
    const [month, year] = part.split(' ')
    return Number(year) * 12 + MONTHS.indexOf(month)
  })
  const total = end - start + 1
  const years = Math.floor(total / 12)
  const months = total % 12
  return [years && `${years} yr${years > 1 ? 's' : ''}`, months && `${months} mo${months > 1 ? 's' : ''}`]
    .filter(Boolean)
    .join(' ')
}

function Role({ exp }: { exp: (typeof experiences)[number] }) {
  const current = exp.period.endsWith('Present')

  return (
    <li className="relative pl-8 sm:pl-10 max-w-none">
      <span className={`timeline-dot ${current ? 'timeline-dot-current' : ''}`} aria-hidden="true" />
      <article className="card">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
          <p className="meta !text-sm !text-[var(--text-primary)] flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM3 10h18M8 3v4M16 3v4" />
            </svg>
            {exp.period}
          </p>
          <span className="meta">{duration(exp.period)}</span>
          {current && <span className="tag !text-[var(--text-primary)]">Current</span>}
        </div>
        <h3 className="text-xl">{exp.role}</h3>
        <p className="muted mb-4">{exp.company}</p>

        {exp.summary && <p className="mb-4">{exp.summary}</p>}
        <div className="flex flex-col gap-4">
          {exp.groups.map((group) => (
            <div key={group.title ?? 'all'}>
              {group.title && <h4 className="font-heading font-semibold mb-1">{group.title}</h4>}
              <ul className="list-disc pl-5 space-y-1 muted marker:text-[var(--accent-primary)]">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ul className="flex flex-wrap gap-2 mt-5" aria-label="Tools used">
          {exp.stack.map((name) => (
            <li key={name} className="tag inline-flex items-center gap-1.5">
              <SkillIcon name={name} className="w-3.5 h-3.5" />
              {name}
            </li>
          ))}
        </ul>
      </article>
    </li>
  )
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.75'] })

  return (
    <Section id="experience" title="Experience">
      <div ref={ref} className="relative">
        <div className="absolute left-[7px] top-8 bottom-8 w-px" style={{ background: 'var(--border-subtle)' }} />
        <motion.div
          className="absolute left-[7px] top-8 bottom-8 w-px origin-top"
          style={{ background: 'var(--accent-primary)', scaleY: reduced ? 1 : scrollYProgress }}
        />
        <ol className="flex flex-col gap-6">
          {experiences.map((exp) => (
            <Role key={exp.period} exp={exp} />
          ))}
        </ol>
      </div>
    </Section>
  )
}
