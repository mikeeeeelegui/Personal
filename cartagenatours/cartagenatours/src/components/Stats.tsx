import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { categories, tours } from '../data/tours'
import { useLang } from '../i18n'

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return setN(to)
    const t0 = performance.now()
    let raf = 0
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, reduce])
  return <span ref={ref}>{n}</span>
}

function Gauge({ n, total, label, i }: { n: number; total: number; label: string; i: number }) {
  const r = 70
  const c = 2 * Math.PI * r
  return (
    <motion.div initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.7 }} className="group relative text-center">
      <div className="relative mx-auto aspect-square w-full max-w-[220px]">
        <svg viewBox="0 0 180 180" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="90" cy="90" r={r} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="8" />
          <motion.circle cx="90" cy="90" r={r} fill="none" stroke="url(#gg)" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} initial={{ strokeDashoffset: c }} whileInView={{ strokeDashoffset: c * (1 - Math.max(0.12, n / total)) }} viewport={{ once: true }} transition={{ duration: 1.8, delay: 0.2 + i * 0.12, ease: 'easeOut' }} />
          <circle cx="90" cy="90" r="56" fill="none" stroke="rgba(64,201,194,.35)" strokeWidth="1" strokeDasharray="2 6" className="origin-center motion-safe:animate-spinSlow" />
          <defs><linearGradient id="gg"><stop offset="0" stopColor="#40C9C2" /><stop offset="1" stopColor="#FFC857" /></linearGradient></defs>
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-display text-5xl font-bold text-white drop-shadow-[0_0_18px_rgba(64,201,194,.6)] sm:text-6xl"><Counter to={n} /></span>
        </div>
      </div>
      <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-sand/75">{label}</p>
    </motion.div>
  )
}

export function Stats() {
  const { t } = useLang()
  const total = tours.length
  const stats = [
    { n: total, total, l: t('Experiencias', 'Experiences') },
    { n: categories.length, total: 6, l: t('Tipos de plan', 'Kinds of plan') },
    { n: tours.filter((x) => x.features.includes('openbar')).length, total, l: t('Con open bar', 'With open bar') },
    { n: tours.filter((x) => x.features.includes('snorkel')).length, total, l: t('Con snorkel', 'With snorkeling') },
  ]
  return (
    <section aria-label={t('Cifras', 'Figures')} className="relative py-16 text-sand">
      <div className="container-x grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s, i) => <Gauge key={s.l} n={s.n} total={s.total} label={s.l} i={i} />)}
      </div>
    </section>
  )
}
