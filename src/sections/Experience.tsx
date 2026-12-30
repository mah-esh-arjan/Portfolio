import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import Section from '../components/Section'
import SkillIcon from '../components/SkillIcon'
import { experiences } from '../data/portfolio'

const VISIBLE = 4

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5 space-y-1 pb-1 muted marker:text-[var(--accent-primary)]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Role({ exp }: { exp: (typeof experiences)[number] }) {
  const [open, setOpen] = useState(false)
  const current = exp.period.endsWith('Present')
  const rest = exp.highlights.slice(VISIBLE)

  return (
    <li className="relative pl-8 sm:pl-10 max-w-none">
      <span className={`timeline-dot ${current ? 'timeline-dot-current' : ''}`} aria-hidden="true" />
      <article className="card">
        <p className="meta mb-2">
          {exp.period}
          {current && <span className="ml-3" style={{ color: 'var(--text-primary)' }}>Current</span>}
        </p>
        <h3 className="text-xl">{exp.role}</h3>
        <p className="muted mb-4">{exp.company}</p>

        <Highlights items={exp.highlights.slice(0, VISIBLE)} />
        {rest.length > 0 && (
          <>
            <div className={`collapse ${open ? 'collapse-open' : ''}`} inert={!open}>
              <div>
                <Highlights items={rest} />
              </div>
            </div>
            <button type="button" className="link text-sm mt-2" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? 'Show less' : `Show ${rest.length} more`}
            </button>
          </>
        )}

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
