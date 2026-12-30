import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { projects } from '../data/portfolio'
import TiltCard from '../components/TiltCard'
import SpotlightCard from '../components/SpotlightGrid'

export default function Projects() {
  const [selected, setSelected] = useState<number | null>(null)
  const hRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: hRef, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])
  const selectedProject = projects.find((p) => p.id === selected)

  return (
    <section id="projects" className="relative py-32 overflow-hidden">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center px-6 mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black" style={{ color: 'var(--ink)' }}>Projects</h2>
      </motion.div>

      {/* Horizontal scroll strip */}
      <div ref={hRef} className="overflow-hidden mb-20">
        <motion.div style={{ x }} className="flex gap-4 w-max px-8">
          {[...projects, ...projects].map((p, i) => (
            <div
              key={i}
              className="px-5 py-2 rounded-full text-sm whitespace-nowrap select-none"
              style={{ border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink3)' }}
            >
              {p.title} · {p.year}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-5">
        {projects.map((project, i) => (
          <div key={project.id}>
            <TiltCard className="h-full">
              <SpotlightCard
                className="h-full p-7 cursor-pointer group"
                data-cursor="View Case"
                style={{ background: 'var(--surface)' } as React.CSSProperties}
              >
                <div className="relative h-full" onClick={() => setSelected(project.id)}>

                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="font-meta w-9 h-9 rounded-lg flex items-center justify-center text-sm"
                      style={{ background: `${project.color}18`, color: project.color }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <span className="font-meta text-xs" style={{ color: 'var(--ink3)' }}>{project.year}</span>
                  </div>

                  <h3
                    className="text-xl font-bold mb-3 transition-colors duration-200"
                    style={{ color: 'var(--ink)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--ink)')}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--ink2)' }}>{project.desc}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded text-xs"
                        style={{ background: `${project.color}14`, color: project.color }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <motion.div
                    className="mt-6 flex items-center gap-1.5 text-sm font-semibold"
                    style={{ color: 'var(--accent)' }}
                    whileHover={{ x: 4 }}
                  >
                    View Details
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected !== null && selectedProject && (
          <>
            <motion.div
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            />
            <motion.div
              className="fixed inset-6 md:inset-20 z-50 rounded-xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <div
                className="h-full p-10 overflow-y-auto"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-6 right-6 w-9 h-9 rounded-full flex items-center justify-center transition-all"
                  style={{ border: '1px solid var(--border)', color: 'var(--ink2)' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.color = 'var(--ink)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border-hover)'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.color = 'var(--ink2)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                  }}
                >
                  ✕
                </button>
                <div
                  className="font-meta inline-block px-3 py-0.5 rounded text-xs mb-6 uppercase"
                  style={{ background: `${selectedProject.color}18`, color: selectedProject.color }}
                >
                  {selectedProject.year}
                </div>
                <h2 className="text-4xl font-black mb-4" style={{ color: 'var(--ink)' }}>{selectedProject.title}</h2>
                <p className="text-lg leading-relaxed mb-8" style={{ color: 'var(--ink2)' }}>{selectedProject.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded text-sm"
                      style={{ background: `${selectedProject.color}14`, color: selectedProject.color }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
