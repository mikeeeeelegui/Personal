import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useAnimationFrame, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'
import { Search, CornerDownLeft } from 'lucide-react'
import { categories, tours } from '../data/tours'
import { useLang } from '../i18n'
import { localCategory, localizeTour } from '../i18n/localize.ts'

/** Fondo vivo: aurora, rejilla, grano y un foco de luz que sigue al cursor. */
export function AuroraBg() {
  const reduce = useReducedMotion()
  const mx = useSpring(useMotionValue(50), { stiffness: 50, damping: 20 })
  const my = useSpring(useMotionValue(40), { stiffness: 50, damping: 20 })
  useEffect(() => {
    const on = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 100)
      my.set((e.clientY / window.innerHeight) * 100)
    }
    window.addEventListener('pointermove', on)
    return () => window.removeEventListener('pointermove', on)
  }, [mx, my])
  const spot = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, rgba(64,201,194,.16), transparent 60%)`
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {[
        { c: 'bg-turq/25', s: 'left-[-10%] top-[5%] h-[55vw] w-[55vw]', a: { x: [0, 120, -40, 0], y: [0, 80, 140, 0] }, d: 26 },
        { c: 'bg-[#2E8FB8]/30', s: 'right-[-15%] top-[30%] h-[60vw] w-[60vw]', a: { x: [0, -100, 60, 0], y: [0, -60, 90, 0] }, d: 32 },
        { c: 'bg-sun/10', s: 'left-[25%] bottom-[-20%] h-[45vw] w-[45vw]', a: { x: [0, 90, -60, 0], y: [0, -70, 30, 0] }, d: 38 },
      ].map((b, i) => (
        <motion.div key={i} className={`absolute rounded-full blur-[120px] ${b.c} ${b.s}`} animate={reduce ? undefined : b.a} transition={{ duration: b.d, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)', backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 50% 30%, #000 20%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, #000 20%, transparent 75%)' }} />
      <motion.div className="absolute inset-0" style={{ background: spot }} />
      <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
    </div>
  )
}

/** Cursor luminoso con estela (solo mouse). */
export function Cursor() {
  const reduce = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 260, damping: 26 })
  const sy = useSpring(y, { stiffness: 260, damping: 26 })
  const [big, setBig] = useState(false)
  const [fine, setFine] = useState(false)
  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setBig(!!(e.target as HTMLElement | null)?.closest('a,button,input,select,textarea,[role=link]'))
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])
  if (reduce || !fine) return null
  return (
    <>
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[120] rounded-full border border-turq/80 mix-blend-screen" style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }} animate={{ width: big ? 64 : 34, height: big ? 64 : 34, backgroundColor: big ? 'rgba(255,200,87,.18)' : 'rgba(64,201,194,0)' }} transition={{ type: 'spring', stiffness: 300, damping: 24 }} />
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[120] h-1.5 w-1.5 rounded-full bg-sun" style={{ x, y, translateX: '-50%', translateY: '-50%' }} />
    </>
  )
}

/** Cortinilla de olas al cambiar de página. */
export function RouteWipe() {
  const { pathname } = useLocation()
  const first = useRef(true)
  const [key, setKey] = useState(0)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setKey((k) => k + 1)
  }, [pathname])
  if (!key) return null
  return (
    <motion.div key={key} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95] bg-gradient-to-br from-turq via-[#2E8FB8] to-abyss" initial={{ y: '100%' }} animate={{ y: ['100%', '0%', '0%', '-100%'] }} transition={{ duration: 1.1, times: [0, 0.4, 0.55, 1], ease: 'easeInOut' }}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute -top-[60px] left-0 h-[61px] w-full text-turq"><path d="M0 60c120-50 240 50 360 0s240-50 360 0 240 50 360 0 240-50 360 0V120H0z" fill="currentColor" /></svg>
    </motion.div>
  )
}

/** Paleta de comandos (Ctrl/⌘ + K) para saltar a cualquier experiencia. */
export function CommandPalette() {
  const { lang, t } = useLang()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === 'Escape') setOpen(false)
    }
    const evt = () => setOpen(true)
    window.addEventListener('keydown', key)
    window.addEventListener('mat:palette', evt)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('mat:palette', evt)
    }
  }, [])
  useEffect(() => {
    if (open) {
      setQ('')
      setSel(0)
    }
  }, [open])
  const list = (() => {
    const n = q.trim().toLowerCase()
    const items = [
      ...categories.map((c) => ({ key: 'c' + c.id, label: localCategory(c, lang).label, hint: t('Categoría', 'Category'), go: `/?c=${c.id}#experiencias` })),
      ...tours.map((x) => {
        const lt = localizeTour(x, lang)
        return { key: x.slug, label: lt.title, hint: localCategory(categories.find((c) => c.id === x.category)!, lang).short, go: `/tour/${x.slug}` }
      }),
    ]
    return (n ? items.filter((i) => i.label.toLowerCase().includes(n) || i.hint.toLowerCase().includes(n)) : items.slice(0, 8)).slice(0, 9)
  })()
  const run = (i: number) => {
    const it = list[i]
    if (!it) return
    setOpen(false)
    nav(it.go)
  }
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[110] grid place-items-start justify-items-center bg-abyss/70 px-4 pt-[14vh] backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={t('Buscar experiencias', 'Search experiences')}>
          <motion.div onMouseDown={(e) => e.stopPropagation()} className="w-full max-w-xl overflow-hidden rounded-3xl border border-turq/40 bg-[#06202e]/95 text-sand shadow-[0_0_80px_-10px_rgba(64,201,194,.5)]" initial={{ y: -20, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: -10, scale: 0.97 }}>
            <div className="flex items-center gap-3 border-b border-white/10 px-5">
              <Search className="h-5 w-5 text-turq" aria-hidden="true" />
              <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setSel(0) }} onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(list.length - 1, s + 1)) } else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)) } else if (e.key === 'Enter') run(sel) }} placeholder={t('Busca un tour, una isla, un plan…', 'Search a tour, an island, a plan…')} className="h-14 w-full bg-transparent text-base outline-none placeholder:text-sand/40" />
              <kbd className="rounded-md border border-white/20 px-1.5 py-0.5 font-mono text-[0.65rem] text-sand/60">ESC</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2">
              {list.length === 0 && <li className="px-4 py-6 text-center text-sand/60">{t('Sin resultados', 'No results')}</li>}
              {list.map((it, i) => (
                <li key={it.key}>
                  <button type="button" onMouseEnter={() => setSel(i)} onClick={() => run(i)} className={`flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition ${i === sel ? 'bg-turq/20 text-white' : 'text-sand/80'}`}>
                    <span className="truncate font-semibold">{it.label}</span>
                    <span className="flex shrink-0 items-center gap-2 font-mono text-[0.65rem] uppercase tracking-widest text-turq">{it.hint}{i === sel && <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Cinta cinética: se acelera y se invierte con la velocidad del scroll. */
const NAMES = ['Bora Bora', 'Pao Pao', 'Isla del Encanto', 'Islabela', 'Cholón', 'Playa Blanca', 'Isla del Sol', 'Mangata', 'Cocoa Beach', 'Sabai', 'Kairo', 'Ibbiza', 'Coralina Island', 'Capri', 'Fénix Beach', 'Isla del Pirata']
function Row({ dir, outline, base }: { dir: 1 | -1; outline?: boolean; base: number }) {
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const v = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const f = useTransform(v, [-1800, 0, 1800], [-6, 0, 6])
  const reduce = useReducedMotion()
  useAnimationFrame((_, d) => {
    if (reduce) return
    const next = x.get() + dir * (base + f.get() * dir * 0.6 * base) * (d / 1000)
    x.set(((next % 50) - 50) % 50)
  })
  const tx = useMotionTemplate`${x}%`
  const word = (n: string, i: number) => (
    <span key={n + i} className={`mx-6 inline-flex items-center gap-12 ${outline ? 'text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.65)]' : 'bg-gradient-to-r from-turq via-white to-sun bg-clip-text text-transparent'}`}>
      {n}
      <span className="text-sun" style={{ WebkitTextStroke: 0 }}>✦</span>
    </span>
  )
  return (
    <motion.div className="flex w-max whitespace-nowrap font-display text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[1.05] tracking-tight" style={{ x: tx }} aria-hidden="true">
      {[0, 1].map((k) => <span key={k}>{NAMES.map((n, i) => word(n, i + k * 100))}</span>)}
    </motion.div>
  )
}
export function KineticMarquee() {
  const { t } = useLang()
  return (
    <section aria-label={t('Destinos que visitamos', 'Destinations we visit')} className="relative overflow-hidden py-10">
      <Row dir={-1} base={3.2} />
      <Row dir={1} base={2.4} outline />
    </section>
  )
}
