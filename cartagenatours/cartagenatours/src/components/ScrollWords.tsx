import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useLang } from '../i18n'

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.14, 1])
  const y = useTransform(p, [i / n, (i + 1) / n], [10, 0])
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.28em] inline-block">
      {w}
    </motion.span>
  )
}

/** Párrafo grande cuyas palabras se "encienden" al hacer scroll. */
export function ScrollWords() {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const text = t('Aquí no vienes solo a ver el mar. Vienes a navegarlo, a probarlo, a bailarlo y a recordarlo para siempre.', 'You are not here just to look at the sea. You are here to sail it, taste it, dance it and remember it forever.')
  const words = text.split(' ')
  return (
    <section aria-label={text} className="relative overflow-hidden bg-abyss py-28 text-sand sm:py-40">
      <div aria-hidden="true" className="absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-turq/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-sun/15 blur-3xl" />
      <div ref={ref} className="container-x relative">
        <p className="eyebrow mb-8 !text-turq">{t('Nuestra forma de viajar', 'Our way to travel')}</p>
        <p className="max-w-5xl font-display text-[clamp(1.9rem,5vw,4rem)] font-semibold leading-[1.12] tracking-tight" aria-hidden="true">
          {words.map((w, i) => (reduce ? <span key={i} className="mr-[0.28em] inline-block">{w}</span> : <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />))}
        </p>
      </div>
    </section>
  )
}
