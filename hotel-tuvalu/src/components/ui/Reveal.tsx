import { m } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = { children: ReactNode; delay?: number; className?: string; y?: number; as?: 'div' | 'li' }

/** Aparición suave al entrar en pantalla (se desactiva con movimiento reducido). */
export function Reveal({ children, delay = 0, className, y = 22, as = 'div' }: Props) {
  const Comp = as === 'li' ? m.li : m.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  )
}
