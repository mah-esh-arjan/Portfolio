import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { personal, education } from '../data/portfolio'
import ScrollRevealText from '../components/ScrollRevealText'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <section ref={ref} id="about" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div style={{ y: textY }}>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-10"
          >
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6" style={{ color: 'var(--ink)' }}>
              Building digital<br />experiences that last.
            </h2>
            <ScrollRevealText text={personal.summary} className="text-lg leading-relaxed" />
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6"
          >
            {[
              { n: '3+', label: 'Years Coding' },
              { n: '10+', label: 'Technologies' },
              { n: '2', label: 'Companies' },
              { n: 'BSc', label: 'Computing' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-lg p-4 text-center"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <div className="text-2xl font-black" style={{ color: 'var(--ink)' }}>{s.n}</div>
                <div className="text-xs mt-1" style={{ color: 'var(--ink2)' }}>{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="rounded-xl p-5"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <div className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: 'var(--accent)' }}>
              Education
            </div>
            <div className="font-semibold" style={{ color: 'var(--ink)' }}>{education.school}</div>
            <div className="text-sm mt-1" style={{ color: 'var(--ink2)' }}>{education.degree}</div>
            <div className="font-meta text-xs mt-2" style={{ color: 'var(--ink3)' }}>{education.period}</div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
