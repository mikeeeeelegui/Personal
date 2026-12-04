import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { cn } from '../utils/cn'

/**
 * Separador de olas entre secciones.
 *  from: clase de fondo de la sección de arriba (p. ej. "bg-abyss")
 *  to:   clase de color de texto = color de la sección de abajo (p. ej. "text-sand")
 */
export function Wave({ from, to, flip, className, boat }: { from: string; to: string; flip?: boolean; className?: string; boat?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const boatX = useTransform(scrollYProgress, [0, 1], ['-6%', '104%'])
  const lift = useTransform(scrollYProgress, [0, 0.5, 1], ['35%', '0%', '-20%'])
  const a = 'M0 60c120-50 240 50 360 0s240-50 360 0V120H0z'
  const b = 'M720 60c120-50 240 50 360 0s240-50 360 0V120H720z'
  return (
    <div ref={ref} aria-hidden="true" className={cn('relative -mt-px overflow-hidden leading-[0]', from, className)}>
      <div className={cn('relative h-12 sm:h-20', to, flip && 'rotate-180')}>
        {[
          { o: 0.35, d: '22s', h: '100%', top: '0' },
          { o: 0.6, d: '16s', h: '100%', top: '0.6rem' },
          { o: 1, d: '11s', h: '100%', top: '1.2rem' },
        ].map((l, i) => (
          <motion.div key={i} className="absolute left-0 w-full" style={{ top: l.top, height: l.h, ...(reduce ? {} : { x: i % 2 ? x2 : x1, y: i === 2 ? 0 : lift }) }}>
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="absolute left-0 h-full w-[200%] motion-safe:animate-waveDrift"
              style={{ opacity: l.o, animationDuration: l.d, animationDirection: i % 2 ? 'reverse' : 'normal' }}
            >
              <path d={a} fill="currentColor" />
              <path d={b} fill="currentColor" />
            </svg>
          </motion.div>
        ))}
        {boat && !reduce && (
          <motion.div className="absolute z-10 w-12 sm:w-16" style={{ left: boatX, top: '-4%' }}>
            <motion.svg viewBox="0 0 64 48" className="w-full drop-shadow-[0_6px_8px_rgba(0,0,0,.25)]" animate={{ y: [0, -4, 0], rotate: [-4, 4, -4] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
              <path d="M30 4v28L8 32z" fill="#FFFFFF" /><path d="M34 10v22h20z" fill="#FFC857" /><path d="M4 34h56l-9 11H13z" fill="#082B3A" />
            </motion.svg>
          </motion.div>
        )}
      </div>
    </div>
  )
}
