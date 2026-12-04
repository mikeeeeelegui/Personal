import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { cn } from '../utils/cn'

type Kind = 'star' | 'shell' | 'fish' | 'sun' | 'wave' | 'bubble'

const art: Record<Kind, React.ReactNode> = {
  star: <path d="M32 6l7 18 19 1-15 12 5 19-16-11-16 11 5-19L6 25l19-1z" />,
  shell: <path d="M8 46c0-22 12-36 24-38 12 2 24 16 24 38zM32 8v38M20 14l5 32M44 14l-5 32M12 28l13 18M52 28L39 46" />,
  fish: <path d="M6 32c10-14 26-16 38-4l14-10v28L44 36C32 48 16 46 6 32zM48 28v.1" />,
  sun: <path d="M32 20a12 12 0 1 0 .1 0zM32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6" />,
  wave: <path d="M2 34c8-14 14-14 22 0s14 14 22 0 10-10 16-4M2 50c8-14 14-14 22 0s14 14 22 0 10-10 16-4" />,
  bubble: <path d="M32 10a22 22 0 1 0 .1 0zM22 24a10 10 0 0 1 8-8" />,
}

/** Dibujito de playa trazado a mano que flota, rota y se mueve con el scroll. */
export function Doodle({ kind, className, strength = 60, spin = 40, color = 'currentColor' }: { kind: Kind; className?: string; strength?: number; spin?: number; color?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [strength, -strength])
  const r = useTransform(scrollYProgress, [0, 1], [-spin, spin])
  return (
    <div ref={ref} aria-hidden="true" className={cn('pointer-events-none absolute z-0 hidden sm:block', className)}>
      <motion.svg
        viewBox="0 0 64 64"
        className="h-full w-full"
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={reduce ? undefined : { y, rotate: r }}
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.5 }}
      >
        {art[kind]}
      </motion.svg>
    </div>
  )
}

/** Velerito que navega por el borde inferior mientras bajas por la página. */
export function ScrollBoat() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const sp = useSpring(scrollYProgress, { stiffness: 80, damping: 22 })
  const left = useTransform(sp, [0, 1], ['2%', '90%'])
  if (reduce) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-[40] hidden h-12 md:block">
      <motion.div style={{ left }} className="absolute bottom-0 w-14">
        <motion.svg viewBox="0 0 64 48" className="w-full text-abyss drop-shadow-[0_4px_8px_rgba(8,43,58,0.25)]" animate={{ y: [0, -3, 0], rotate: [-3, 3, -3] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
          <path d="M30 4v28L8 32z" fill="#FFFFFF" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M34 10v22h20z" fill="#FFC857" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M4 34h56l-9 11H13z" fill="currentColor" />
        </motion.svg>
        <svg viewBox="0 0 64 10" className="-mt-1 w-full text-turq"><path d="M0 5c8-6 12-6 20 0s12 6 20 0 12-6 24 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
      </motion.div>
    </div>
  )
}
