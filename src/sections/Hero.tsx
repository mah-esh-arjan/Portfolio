import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { personal } from '../data/portfolio'
import MagneticButton from '../components/MagneticButton'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&'

function ScrambleText({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    let frame = 0
    let interval: ReturnType<typeof setInterval>
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        if (!ref.current) return
        ref.current.innerText = text
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' '
            if (i < frame / 2) return char
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')
        frame++
        if (frame > text.length * 2) {
          clearInterval(interval)
          if (ref.current) ref.current.innerText = text
        }
      }, 40)
    }, delay)
    return () => { clearTimeout(timeout); clearInterval(interval) }
  }, [text, delay])
  return <span ref={ref}>{text}</span>
}

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item: Variants = {
  hidden: { y: 60, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        <motion.div variants={stagger} initial="hidden" animate="show">

          {/* Status */}
          <motion.div variants={item} className="inline-flex items-center gap-2 mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-sm" style={{ color: 'var(--ink2)' }}>Available for work</span>
          </motion.div>

          {/* First name */}
          <motion.div variants={item} className="clip-reveal mb-3">
            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none" style={{ color: 'var(--ink)' }}>
              <ScrambleText text={personal.name.split(' ')[0]} delay={300} />
            </h1>
          </motion.div>

          {/* Last name — accent, solid, never gradient */}
          <motion.div variants={item} className="clip-reveal mb-8">
            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none" style={{ color: 'var(--accent)' }}>
              <ScrambleText text={personal.name.split(' ')[1]} delay={500} />
            </h1>
          </motion.div>

          {/* Role */}
          <motion.div variants={item} className="mb-8">
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm"
              style={{ border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink2)' }}
            >
              {personal.title}
            </span>
          </motion.div>

          {/* Summary */}
          <motion.p
            variants={item}
            className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12"
            style={{ color: 'var(--ink2)' }}
          >
            {personal.summary}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 rounded-full font-semibold text-sm transition-colors duration-200"
              style={{ background: 'var(--accent)', color: 'var(--bg)' } as React.CSSProperties}
              data-cursor="Explore"
            >
              View Projects
            </MagneticButton>
            <MagneticButton
              href="mailto:mah.dot98@gmail.com"
              className="px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-200"
              style={{ border: '1px solid var(--border)', color: 'var(--ink2)' } as React.CSSProperties}
            >
              Get In Touch
            </MagneticButton>
          </motion.div>

          {/* Scroll hint */}
          <motion.div variants={item} className="mt-20 flex flex-col items-center gap-2">
            <span className="text-xs" style={{ color: 'var(--ink3)' }}>Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className="w-px h-10"
              style={{ background: 'linear-gradient(to bottom, var(--ink3), transparent)' }}
            />
          </motion.div>

        </motion.div>
      </motion.div>
    </section>
  )
}
