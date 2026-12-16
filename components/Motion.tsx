'use client'

import { useEffect, useRef, ReactNode } from 'react'
import { motion, animate, useInView, useReducedMotion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1] as const

// Grille : les tuiles apparaissent l'une après l'autre quand la grille entre à l'écran
export const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

// Tuile : fondu + légère montée
export const tileVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
}

// Survol d'une tuile cliquable
export const tileHover = { y: -4, transition: { type: 'spring' as const, stiffness: 300, damping: 22 } }

export function Grid({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`bento ${className}`}
      variants={gridVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ title, num }: { title: string; num: string }) {
  return (
    <motion.div
      className="section-head"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <h2>{title}</h2>
      <p>{num}</p>
    </motion.div>
  )
}

// Nombre qui défile jusqu'à sa valeur (ex. « 10+ ») quand il devient visible
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    const match = value.match(/^(\d+)(.*)$/)
    if (!el || !match || !inView || reduce) return
    const target = Number(match[1])
    const suffix = match[2]
    const controls = animate(0, target, {
      duration: 1.2,
      ease: EASE,
      onUpdate: v => { el.textContent = `${Math.round(v)}${suffix}` },
    })
    return () => controls.stop()
  }, [inView, reduce, value])

  return <span ref={ref}>{value}</span>
}
