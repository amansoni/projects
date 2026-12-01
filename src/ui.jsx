import { useEffect, useRef } from 'react'
import { motion, animate, useInView } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '', y = 24 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Counter({ to, prefix = '', suffix = '', decimals = 0, duration = 1.8 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  useEffect(() => {
    if (!inView || !ref.current) return
    const controls = animate(0, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, to, prefix, suffix, decimals, duration])
  return (
    <span ref={ref}>
      {prefix}
      {to.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export function Section({ id, eyebrow, title, children, intro, className = '' }) {
  return (
    <section id={id} className={`relative mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-8 md:py-32 ${className}`}>
      <Reveal className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand">{eyebrow}</p>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">{title}</h2>
        {intro && <p className="mt-5 text-base text-zinc-400 sm:text-lg">{intro}</p>}
      </Reveal>
      {children}
    </section>
  )
}

export function IconBox({ icon: Icon, color = '#00A86B', size = 22 }) {
  return (
    <span
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10"
      style={{ background: `${color}1f`, color }}
    >
      <Icon size={size} strokeWidth={1.75} />
    </span>
  )
}
