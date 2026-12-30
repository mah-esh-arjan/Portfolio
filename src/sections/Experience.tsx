import { useRef } from 'react'
import { motion } from 'framer-motion'
import { experiences } from '../data/portfolio'

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black" style={{ color: 'var(--ink)' }}>
            Experience
          </h2>
        </motion.div>

        <div ref={containerRef} className="flex flex-col gap-5">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: 'easeOut' }}
              className="stack-card"
              style={{ zIndex: i + 1 }}
            >
              <div
                className="rounded-xl p-8 transition-colors duration-300"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-hover)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold" style={{ color: 'var(--ink)' }}>{exp.company}</h3>
                    <span
                      className="inline-block mt-1.5 px-2.5 py-0.5 rounded text-xs font-medium"
                      style={{ background: `${exp.color}18`, color: exp.color }}
                    >
                      {exp.role}
                    </span>
                  </div>
                  <span className="font-meta text-xs uppercase" style={{ color: 'var(--ink3)' }}>{exp.period}</span>
                </div>

                <ul className="space-y-2.5">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--ink2)' }}>
                      <span className="mt-[7px] w-1 h-1 rounded-full shrink-0" style={{ background: exp.color }} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
