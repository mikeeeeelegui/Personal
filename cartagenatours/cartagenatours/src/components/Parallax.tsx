import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { cn } from '../utils/cn'

/** Mueve a sus hijos en vertical a distinta velocidad que el scroll (profundidad). */
export function ParallaxY({ children, from = -40, to = 40, className }: { children: ReactNode; from?: number; to?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [from, to])
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { y }}>{children}</motion.div>
    </div>
  )
}

/** Fondo a pantalla completa con parallax + zoom suave. Ponlo como primer hijo de una sección `relative overflow-hidden`. */
export function ParallaxBg({ children, className, strength = 14 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.1, 1.18])
  return (
    <div ref={ref} aria-hidden="false" className={cn('absolute inset-0 -z-20 overflow-hidden', className)}>
      <motion.div className="absolute -inset-[14%]" style={reduce ? undefined : { y, scale }}>
        {children}
      </motion.div>
    </div>
  )
}
