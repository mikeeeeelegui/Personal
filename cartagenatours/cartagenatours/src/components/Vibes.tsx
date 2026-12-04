import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const flags = ['#FFC857', '#40C9C2', '#2E8FB8', '#FFFFFF', '#8FD6A8', '#FFC857', '#40C9C2', '#2E8FB8', '#FFFFFF', '#8FD6A8', '#FFC857', '#40C9C2']

/** Guirnalda de banderines de playa que se mece. */
export function Pennants({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 90" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 8Q300 80 600 28T1200 8" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      {flags.map((c, i) => {
        const x = 50 + i * 100
        const y = 8 + Math.sin((i / 11) * Math.PI) * 38 + (i % 2) * 4
        return (
          <motion.path
            key={i}
            d={`M${x - 22} ${y}l44 0-22 40z`}
            fill={c}
            style={{ transformOrigin: `${x}px ${y}px` }}
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 3 + (i % 3) * 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }}
          />
        )
      })}
    </svg>
  )
}

/** Gaviotas que cruzan el cielo en bucle. */
export function Seagulls({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <motion.svg
          key={i}
          viewBox="0 0 40 16"
          className="absolute h-4 w-10 text-white/80"
          style={{ top: `${10 + i * 11}%` }}
          initial={{ x: '-12vw' }}
          animate={{ x: '112vw', y: [0, -10, 4, -6, 0] }}
          transition={{ duration: 22 + i * 5, repeat: Infinity, ease: 'linear', delay: i * 4 }}
        >
          <motion.path d="M2 12c6-12 12-12 18-2 6-10 12-10 18 2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }} animate={{ scaleY: [1, 0.45, 1] }} transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }} />
        </motion.svg>
      ))}
    </div>
  )
}

/** Lanchas que cruzan el mar de lado a lado, a distinta velocidad. */
export function SailingBoats({ className = '' }: { className?: string }) {
  const boats = [
    { top: '10%', s: 1, dur: 42, delay: 0, back: false },
    { top: '45%', s: 0.65, dur: 58, delay: -20, back: true },
    { top: '70%', s: 0.85, dur: 36, delay: -8, back: false },
  ]
  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      {boats.map((b, i) => (
        <motion.div key={i} className="absolute w-14" style={{ top: b.top, scale: b.s, scaleX: b.back ? -b.s : b.s }} initial={{ left: b.back ? '108%' : '-10%' }} animate={{ left: b.back ? '-10%' : '108%' }} transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'linear' }}>
          <motion.svg viewBox="0 0 64 48" className="w-full" animate={{ y: [0, -4, 0], rotate: [-3, 3, -3] }} transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}>
            <path d="M30 4v28L8 32z" fill="#FFFFFF" /><path d="M34 10v22h20z" fill="#FFC857" /><path d="M4 34h56l-9 11H13z" fill="#F5EBDD" />
          </motion.svg>
          <svg viewBox="0 0 64 10" className="-mt-1 w-full text-turq/70"><path d="M0 5c8-6 12-6 20 0s12 6 20 0 12-6 24 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
        </motion.div>
      ))}
    </div>
  )
}

/** Hora real en Cartagena (zona America/Bogota), estilo panel de instrumentos. */
export function HudClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(id)
  }, [])
  const time = new Intl.DateTimeFormat('es-CO', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Bogota' }).format(now)
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-turq/40 bg-abyss/50 px-3.5 py-1.5 font-mono text-[0.7rem] tracking-widest text-turq backdrop-blur">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-turq" />
      10.39°N · 75.48°W · {time}
    </span>
  )
}
