import { useEffect, useRef, useState } from 'react'

interface Props {
  id: string
  title: string
  children: React.ReactNode
}

export default function Section({ id, title, children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id={id} className="py-16" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className={`reveal ${visible ? 'is-visible' : ''}`}>
        <h2 className="text-2xl md:text-3xl mb-8">{title}</h2>
        {children}
      </div>
    </section>
  )
}
