import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface Props {
  text: string
  className?: string
}

export default function ScrollRevealText({ text, className = '' }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.4'] })
  const words = text.split(' ')

  return (
    <p ref={ref} className={`flex flex-wrap gap-x-[0.3em] gap-y-1 ${className}`} style={{ color: 'var(--ink2)' }}>
      {words.map((word, i) => {
        const start = i / words.length
        const end = (i + 1) / words.length
        const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1])
        return (
          <motion.span key={i} style={{ opacity }} className="inline-block">
            {word}
          </motion.span>
        )
      })}
    </p>
  )
}
