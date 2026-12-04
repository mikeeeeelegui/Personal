import type { ElementType, ReactNode } from 'react'
import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Título que se revela línea por línea (máscara). */
export function RevealLines({
  lines,
  as: Tag = 'h2',
  className,
  lineClassName,
  immediate,
  delay = 0,
}: {
  lines: ReactNode[]
  as?: ElementType
  className?: string
  lineClassName?: string[] | string
  immediate?: boolean
  delay?: number
}) {
  const anim = immediate
    ? { animate: { y: '0%' } }
    : { whileInView: { y: '0%' }, viewport: { once: true, margin: '0px 0px -60px 0px' } }
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className={`block ${Array.isArray(lineClassName) ? (lineClassName[i] ?? '') : (lineClassName ?? '')}`}
            initial={{ y: '105%' }}
            {...anim}
            transition={{ duration: 0.95, delay: delay + i * 0.12, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
