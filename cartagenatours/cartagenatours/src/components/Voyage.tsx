import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { categories, countByCategory, type CategoryId } from '../data/tours'
import { useLang } from '../i18n'
import { localCategory } from '../i18n/localize.ts'
import { Magnetic } from './Magnetic'
import { HudClock, Seagulls } from './Vibes'

/** Progreso (0..1) en el que se centra cada capítulo del viaje. */
const STOPS = [0.03, 0.2, 0.37, 0.54, 0.72, 0.92]
const CHAPTERS: { id: CategoryId | 'hero'; extra?: CategoryId }[] = [
  { id: 'hero' },
  { id: 'excursiones' },
  { id: 'beachclubs' },
  { id: 'baru' },
  { id: 'noche' },
  { id: 'cultura', extra: 'ciudades' },
]

/* ---------- Paleta del cielo y del mar a lo largo del día ---------- */
const P = [0, 0.2, 0.4, 0.58, 0.74, 0.86, 1]
const SKY_TOP = ['#0E6C8F', '#1C9BD0', '#2AA7E0', '#3A8FD0', '#34428F', '#0A2433', '#06202E']
const SKY_BOT = ['#F9E3B0', '#BDEBF0', '#CFF6F5', '#FFE9A8', '#FFC857', '#16456B', '#0D3A52']
const SEA_TOP = ['#3FC1C5', '#1FA5C2', '#17A1BF', '#2A8FB5', '#2A5FA0', '#0E3550', '#0A2A3E']
const SEA_BOT = ['#0D5266', '#0B5E78', '#0A5A74', '#0C4C6B', '#142F66', '#071E2E', '#04141F']

/* ---------- El mundo: ilustración larga que se desplaza ---------- */
const houses = [
  [60, 90, 150, '#FFC857'], [160, 80, 120, '#40C9C2'], [250, 100, 170, '#F7E3B0'], [360, 84, 130, '#2E8FB8'], [450, 96, 160, '#8FD6A8'],
  [700, 90, 140, '#F7E3B0'], [800, 80, 175, '#FFC857'], [890, 100, 125, '#40C9C2'], [1000, 86, 155, '#2E8FB8'],
] as const

function Palm({ x, y, s = 1, lean = 1 }: { x: number; y: number; s?: number; lean?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * lean} ${s})`}>
      <path d="M0 0c8-50 6-96-4-140" fill="none" stroke="#7A4E2D" strokeWidth="9" strokeLinecap="round" />
      <g fill="#2FA866">
        <path d="M-4-140c-34-30-72-20-96 8 32-14 62-4 96-8z" /><path d="M-4-140c34-30 72-20 96 8-32-14-62-4-96-8z" />
        <path d="M-4-140c-14-44-46-60-80-50 32 4 60 22 80 50z" /><path d="M-4-140c14-44 46-60 80-50-32 4-60 22-80 50z" />
        <path d="M-4-140c-2-30 4-54 18-70-2 26-8 48-18 70z" fill="#238F57" />
      </g>
    </g>
  )
}

function Parasol({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0v-90" stroke="#082B3A" strokeWidth="4" />
      <path d="M-56-90a56 40 0 0 1 112 0z" fill={c} />
      <path d="M-18-90a18 40 0 0 1 0-38M18-90a18 40 0 0 0 0-38" fill="none" stroke="#fff" strokeWidth="5" opacity=".7" />
      <rect x="-40" y="-6" width="80" height="6" rx="3" fill="#F5EBDD" opacity=".9" />
    </g>
  )
}

function World() {
  const H = 640 // horizonte
  return (
    <svg viewBox="0 0 4800 1000" className="h-full w-full" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="vsand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4DA" /><stop offset="1" stopColor="#EBD3A3" /></linearGradient>
        <linearGradient id="vglint" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>

      {/* —— Cartagena amurallada —— */}
      <g>
        <path d={`M20 ${H}V560h30v-16h26v16h40v-16h26v16h40v-16h26v16h40v-16h26v16h880V${H}z`} fill="#E3C894" />
        <path d={`M20 ${H}V600h1060V${H}z`} fill="#000" opacity=".12" />
        {houses.map(([x, w, h, c], i) => (
          <g key={i}>
            <rect x={x} y={560 - h} width={w} height={h + 10} fill={c} />
            <rect x={x + w - 14} y={560 - h} width="14" height={h + 10} fill="#000" opacity=".1" />
            <rect x={x + 14} y={560 - h + 26} width={w - 34} height="16" rx="3" fill="#fff" opacity=".9" />
            <rect x={x + 14} y={560 - h + 66} width={w - 34} height="34" rx="3" fill="#082B3A" opacity=".8" />
            <rect x={x + 8} y={560 - h + 104} width={w - 22} height="7" fill="#082B3A" opacity=".5" />
          </g>
        ))}
        {/* Torre del Reloj */}
        <g>
          <rect x="560" y="330" width="96" height="240" fill="#F7E3B0" /><rect x="632" y="330" width="24" height="240" fill="#000" opacity=".1" />
          <path d="M548 330h120l-60-70z" fill="#0D5266" /><path d="M608 260v-34" stroke="#082B3A" strokeWidth="5" /><path d="M608 226l30 8-30 8z" fill="#FFC857" />
          <circle cx="608" cy="392" r="26" fill="#fff" stroke="#082B3A" strokeWidth="5" /><path d="M608 392v-16M608 392l12 7" stroke="#082B3A" strokeWidth="5" strokeLinecap="round" />
          <path d="M586 570v-60a22 22 0 0 1 44 0v60z" fill="#082B3A" />
        </g>
        {/* Catedral */}
        <g>
          <rect x="1090" y="440" width="170" height="130" fill="#FFF0CC" />
          <path d="M1100 440a75 66 0 0 1 150 0z" fill="#40C9C2" /><path d="M1175 374v-34M1163 352h24" stroke="#082B3A" strokeWidth="5" />
          <rect x="1190" y="450" width="30" height="40" rx="15" fill="#082B3A" opacity=".7" />
        </g>
        <Palm x={520} y={H} s={1.1} /><Palm x={1300} y={H} s={0.9} lean={-1} />
      </g>

      {/* —— Islas del Rosario —— */}
      <g transform="translate(-480 0)">
        {[[1800, 130, 40], [2060, 200, 52], [2330, 110, 34]].map(([x, w, h], i) => (
          <g key={i}>
            <ellipse cx={x} cy={H} rx={w} ry={h} fill="url(#vsand)" />
            <ellipse cx={x} cy={H - h + 8} rx={w * 0.8} ry={h * 0.45} fill="#4DBF7A" />
            <Palm x={x - w * 0.3} y={H - h + 14} s={0.8 + i * 0.1} /><Palm x={x + w * 0.35} y={H - h + 16} s={0.65} lean={-1} />
          </g>
        ))}
      </g>

      {/* —— Beach club —— */}
      <g transform="translate(-850 0)">
        <rect x="2700" y="632" width="420" height="16" rx="5" fill="#7A4E2D" />
        {[2730, 2800, 2870, 2940, 3010, 3080].map((x) => <rect key={x} x={x} y="648" width="8" height="64" fill="#5E3C22" />)}
        <Parasol x={2760} y={632} c="#FFC857" /><Parasol x={2870} y={632} c="#40C9C2" /><Parasol x={2980} y={632} c="#FFFFFF" /><Parasol x={3090} y={632} c="#2E8FB8" />
        <rect x="3140" y="520" width="140" height="112" fill="#F7E3B0" /><path d="M3128 520h164l-82-60z" fill="#0D5266" />
        <path d="M3140 556h140M3140 586h140" stroke="#082B3A" strokeOpacity=".15" strokeWidth="4" />
        <path d="M3160 540l30 6M3250 540l-30 6" stroke="#FFC857" strokeWidth="5" />
      </g>

      {/* —— Playa Blanca / Barú —— */}
      <g transform="translate(-1000 0)">
        <path d={`M3420 ${H}c120-26 360-30 560-8c140 14 240 10 330 8V${H + 8}H3420z`} fill="url(#vsand)" />
        <path d={`M3420 ${H}c120-26 360-30 560-8`} fill="none" stroke="#fff" strokeWidth="6" opacity=".7" />
        <Palm x={3560} y={H - 8} s={1.25} /><Palm x={3760} y={H - 14} s={1} lean={-1} /><Palm x={3960} y={H - 12} s={1.15} /><Palm x={4180} y={H - 6} s={0.8} lean={-1} />
        <path d="M3660 560q50 40 100 0" fill="none" stroke="#FFC857" strokeWidth="6" strokeLinecap="round" />
        <path d="M3650 470v90M3770 470v90" stroke="#7A4E2D" strokeWidth="7" />
      </g>

      {/* —— Volcán del Totumo —— */}
      <g>
        <path d={`M3980 ${H}l130-210q70-24 140 0l130 210z`} fill="#8C6A52" /><path d={`M3980 ${H}l130-210q70-24 140 0l-60 210z`} fill="#000" opacity=".12" />
        <ellipse cx="4180" cy="430" rx="70" ry="12" fill="#5E463A" /><circle cx="4160" cy="420" r="8" fill="#A58A74" /><circle cx="4200" cy="418" r="6" fill="#A58A74" />
        <Palm x={3930} y={H} s={0.9} /><Palm x={4400} y={H} s={1} lean={-1} />
      </g>

      {/* —— Faro y muelle de la noche —— */}
      <g transform="translate(-760 0)">
        <path d={`M4460 ${H}h110l-14-260h-82z`} fill="#F5EBDD" /><path d="M4474 560h92M4466 470h108M4480 400h80" stroke="#E4572E" strokeWidth="0" />
        <path d={`M4460 ${H}h110l-4-60h-102z`} fill="#2E8FB8" /><path d="M4476 480h80l-4-60h-72z" fill="#2E8FB8" />
        <rect x="4490" y="352" width="50" height="38" fill="#FFE9A8" /><path d="M4480 352h70l-35-34z" fill="#082B3A" />
        <path d="M4515 372L5000 300M4515 372L5000 440" stroke="#FFE9A8" strokeWidth="0" />
        <path d="M4515 372 4000 260v224z" fill="#FFE9A8" opacity=".14" />
        <rect x="4200" y="632" width="240" height="12" rx="4" fill="#5E3C22" />
        {[4220, 4290, 4360, 4420].map((x) => (<g key={x}><rect x={x} y="644" width="7" height="50" fill="#3F2918" /><circle cx={x + 3} cy="620" r="9" fill="#FFE9A8" /></g>))}
      </g>

      {/* brillos sobre el agua del horizonte */}
      <rect x="0" y={H} width="4800" height="10" fill="url(#vglint)" opacity=".5" />
    </svg>
  )
}

function Far() {
  return (
    <svg viewBox="0 0 3200 1000" className="h-full w-full" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <g fill="#fff" opacity=".85">
        {[[200, 150, 1], [900, 260, 0.7], [1500, 120, 1.2], [2100, 230, 0.8], [2700, 150, 1]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx="0" cy="0" rx="110" ry="26" /><ellipse cx="-50" cy="-18" rx="56" ry="26" /><ellipse cx="40" cy="-24" rx="66" ry="30" /></g>
        ))}
      </g>
      <g fill="#0D5266" opacity=".35">
        <path d="M0 640q200-90 420-20t380-30q200-70 420 30t400-50q220-60 440 20t420-30q240-50 520 50V650H0z" />
      </g>
    </svg>
  )
}

/* ---------- Capítulos ---------- */
function Chapter({ i, p, children }: { i: number; p: MotionValue<number>; children: React.ReactNode }) {
  const c = STOPS[i]
  const first = i === 0
  const opacity = useTransform(p, first ? [0, 0.08, 0.13] : [c - 0.085, c - 0.045, c + 0.045, c + 0.085], first ? [1, 1, 0] : [0, 1, 1, 0])
  const y = useTransform(p, first ? [0, 0.13] : [c - 0.085, c, c + 0.085], first ? [0, -60] : [50, 0, -50])
  const pe = useTransform(opacity, (o) => (o > 0.35 ? 'auto' : 'none'))
  return (
    <motion.div style={{ opacity, y, pointerEvents: pe }} className="absolute inset-x-0 bottom-0 z-20">
      {children}
    </motion.div>
  )
}

export function Voyage() {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 })
  const [vp, setVp] = useState({ w: 1440, h: 900 })
  useEffect(() => {
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])

  const worldW = Math.max(vp.h * 4.8, vp.w * 1.6)
  const farW = Math.max(vp.h * 3.2, vp.w * 1.3)
  const sc = worldW / 4800
  const travel = Math.min(3200 * sc, worldW - vp.w)
  const worldX = useTransform(p, [0, 1], [0, -travel])
  const farX = useTransform(p, [0, 1], [0, -(farW - vp.w) * 0.8])

  const skyTop = useTransform(p, P, SKY_TOP)
  const skyBot = useTransform(p, P, SKY_BOT)
  const seaTop = useTransform(p, P, SEA_TOP)
  const seaBot = useTransform(p, P, SEA_BOT)
  const sky = useMotionTemplate`linear-gradient(to bottom, ${skyTop}, ${skyBot} 78%)`
  const sea = useMotionTemplate`linear-gradient(to bottom, ${seaTop}, ${seaBot})`
  const stars = useTransform(p, [0.74, 0.88], [0, 1])
  const day = useTransform(p, [0.7, 0.86], [1, 0])
  const plankton = useTransform(p, [0.8, 0.92], [0, 1])
  const sunX = useTransform(p, [0, 0.8], ['10%', '86%'])
  const sunY = useTransform(p, [0, 0.35, 0.65, 0.84], ['52%', '13%', '34%', '66%'])
  const sunO = useTransform(p, [0.78, 0.86], [1, 0])
  const moonY = useTransform(p, [0.72, 0.95], ['70%', '16%'])
  const moonO = useTransform(p, [0.74, 0.88], [0, 1])
  const lat = useTransform(p, [0, 0.37, 0.54, 0.72, 1], [10.42, 10.18, 10.17, 10.14, 10.39], { clamp: true })
  const lng = useTransform(p, [0, 0.37, 0.54, 0.72, 1], [75.55, 75.74, 75.7, 75.6, 75.48], { clamp: true })
  const latT = useTransform(lat, (v) => `${v.toFixed(3)}°N`)
  const lngT = useTransform(lng, (v) => `${v.toFixed(3)}°W`)
  const idx = useTransform(p, (v) => {
    let k = 0
    STOPS.forEach((s, i) => v >= s - 0.09 && (k = i))
    return k
  })
  const [chapter, setChapter] = useState(0)
  useEffect(() => idx.on('change', (v) => setChapter(v)), [idx])
  const bar = useTransform(p, [0, 1], ['0%', '100%'])

  const go = (i: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + STOPS[i] * (el.offsetHeight - window.innerHeight), behavior: 'smooth' })
  }

  const chapterTitle = (i: number) => (i === 0 ? t('Zarpa', 'Set sail') : localCategory(categories.find((c) => c.id === CHAPTERS[i].id)!, lang).label)

  return (
    <div ref={ref} id="inicio" className="relative h-[680svh]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* cielo */}
        <motion.div className="absolute inset-0" style={{ background: sky }} />
        <motion.div className="absolute inset-0" style={{ opacity: stars }} aria-hidden="true">
          {Array.from({ length: 70 }).map((_, i) => (
            <span key={i} className="absolute rounded-full bg-white motion-safe:animate-pulse" style={{ left: `${(i * 53 + 7) % 100}%`, top: `${(i * 29 + 3) % 52}%`, width: 1 + (i % 3), height: 1 + (i % 3), animationDelay: `${(i % 7) * 0.4}s` }} />
          ))}
        </motion.div>
        {/* sol y luna */}
        <motion.div aria-hidden="true" className="absolute z-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFE28A] shadow-[0_0_120px_50px_rgba(255,214,120,.6)] sm:h-52 sm:w-52" style={{ left: sunX, top: sunY, opacity: sunO }} />
        <motion.div aria-hidden="true" className="absolute z-0 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5EBDD] shadow-[0_0_80px_20px_rgba(190,225,255,.4)] sm:h-32 sm:w-32" style={{ left: '66%', top: moonY, opacity: moonO }}>
          <span className="absolute left-[22%] top-[28%] h-4 w-4 rounded-full bg-[#d8cdb8]" /><span className="absolute left-[56%] top-[52%] h-6 w-6 rounded-full bg-[#d8cdb8]" />
        </motion.div>
        <motion.div style={{ opacity: day }} className="pointer-events-none absolute inset-x-0 top-20 h-1/2">
          <Seagulls className="h-full w-full" />
        </motion.div>

        {/* nubes y fondo lejano */}
        <motion.div className="absolute bottom-0 left-0 h-full" style={{ x: reduce ? 0 : farX, width: farW }}>
          <Far />
        </motion.div>
        {/* mundo principal */}
        <motion.div className="absolute bottom-0 left-0 h-full" style={{ x: reduce ? 0 : worldX, width: worldW }}>
          <World />
        </motion.div>

        {/* mar */}
        <motion.div className="absolute inset-x-0 bottom-0 top-[64%]" style={{ background: sea }}>
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(ellipse 60px 8px at 50% 50%, rgba(255,255,255,.5), transparent 70%)', backgroundSize: '160px 44px' }} />
          {[0, 1, 2].map((i) => (
            <svg key={i} viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute left-0 w-[200%] motion-safe:animate-waveDrift" style={{ top: `${-6 + i * 22}%`, height: '26%', opacity: 0.22 + i * 0.1, animationDuration: `${12 - i * 3}s`, animationDirection: i % 2 ? 'reverse' : 'normal', color: i === 2 ? '#fff' : '#9be7e9' }}>
              <path d="M0 60c120-50 240 50 360 0s240-50 360 0V120H0z" fill="currentColor" /><path d="M720 60c120-50 240 50 360 0s240-50 360 0V120H720z" fill="currentColor" />
            </svg>
          ))}
          {/* plancton luminoso */}
          <motion.div className="absolute inset-0" style={{ opacity: plankton }} aria-hidden="true">
            {Array.from({ length: 46 }).map((_, i) => (
              <span key={i} className="absolute rounded-full bg-turq motion-safe:animate-pulse" style={{ left: `${(i * 37 + 9) % 100}%`, top: `${(i * 23 + 11) % 90}%`, width: 3 + (i % 4), height: 3 + (i % 4), boxShadow: '0 0 14px 4px rgba(64,201,194,.9)', animationDelay: `${(i % 9) * 0.3}s`, animationDuration: `${1.6 + (i % 4) * 0.5}s` }} />
            ))}
          </motion.div>
        </motion.div>

        {/* la lancha */}
        <div className="pointer-events-none absolute left-[56%] top-[33%] z-10 w-[min(46vw,260px)] -translate-x-1/2 sm:left-[64%] sm:top-[47%] sm:w-[300px]">
          <motion.svg viewBox="0 0 200 150" className="w-full drop-shadow-[0_18px_18px_rgba(0,0,0,.3)]" animate={reduce ? undefined : { y: [0, -9, 0], rotate: [-2.5, 2.5, -2.5] }} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}>
            <path d="M92 6v90L24 96z" fill="#FFFFFF" /><path d="M98 22v74h62z" fill="#FFC857" /><path d="M92 6v90h6V22z" fill="#082B3A" opacity=".15" />
            <path d="M92 6l16 10-16 8z" fill="#40C9C2" />
            <path d="M10 98h180l-26 34H38z" fill="#082B3A" /><path d="M10 98h180l-4 8H14z" fill="#F5EBDD" /><circle cx="64" cy="114" r="5" fill="#40C9C2" /><circle cx="90" cy="114" r="5" fill="#40C9C2" /><circle cx="116" cy="114" r="5" fill="#40C9C2" />
          </motion.svg>
          <svg viewBox="0 0 200 40" className="-mt-4 w-full"><path d="M0 14c20-14 34-14 54 0s34 14 54 0 34-14 54 0 22 6 38-2" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="6" strokeLinecap="round" /><path d="M-20 30c20-12 34-12 54 0s34 12 54 0" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="5" strokeLinecap="round" /></svg>
        </div>

        {/* sombra superior para que el texto siempre se lea */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-abyss/45 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[62%] bg-gradient-to-t from-abyss/80 via-abyss/30 to-transparent sm:h-[55%]" />

        {/* HUD */}
        <div className="pointer-events-none absolute inset-x-0 top-24 z-30 flex justify-center sm:top-[5.6rem]">
          <ol className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/25 bg-abyss/45 px-3 py-2 backdrop-blur-xl">
            {CHAPTERS.map((c, i) => (
              <li key={c.id}>
                <button type="button" onClick={() => go(i)} aria-label={chapterTitle(i)} aria-current={chapter === i} className="group relative grid h-5 w-5 place-items-center">
                  <span className={`block rounded-full transition-all duration-300 ${chapter === i ? 'h-3 w-7 bg-sun' : 'h-2 w-2 bg-white/50 group-hover:bg-white'}`} />
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="pointer-events-none absolute bottom-5 right-5 z-30 hidden text-right font-mono text-[0.68rem] tracking-[0.2em] text-white/80 sm:block">
          <p><motion.span>{latT}</motion.span> · <motion.span>{lngT}</motion.span></p>
          <p className="mt-1 text-turq">{String(chapter + 1).padStart(2, '0')} / 06 — {chapterTitle(chapter)}</p>
        </div>
        <motion.div aria-hidden="true" className="absolute bottom-0 left-0 z-30 h-1 bg-gradient-to-r from-turq via-sun to-turq" style={{ width: bar }} />

        {/* capítulos */}
        <Chapter i={0} p={p}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-abyss/70 via-abyss/25 to-transparent" />
          <div className="container-x pb-[16svh] sm:pb-[14svh]">
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-5 inline-flex items-center gap-3"><HudClock /></motion.p>
            <h1 className="text-[clamp(2.5rem,7.4vw,5.6rem)] font-semibold leading-[0.95] tracking-tight text-white [text-shadow:0_6px_40px_rgba(8,43,58,.7)]">
              <span className="block">{t('Cartagena se vive,', 'Cartagena is lived,')}</span>
              <em className="block text-shimmer">{t('no solo se visita.', 'not just visited.')}</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">{t('Baja por la página y navega con nosotros: de la ciudad amurallada a las islas, de la tarde al plancton luminoso.', 'Scroll down and sail with us: from the walled city to the islands, from afternoon to glowing plankton.')}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic><Link to="/#experiencias" className="btn-coral group">{t('Ver todas las experiencias', 'See all experiences')} <ArrowDownRight className="h-4 w-4" aria-hidden="true" /></Link></Magnetic>
              <Magnetic><button type="button" onClick={() => go(1)} className="btn-ghost-light">{t('Empezar el viaje', 'Start the voyage')}</button></Magnetic>
            </div>
          </div>
        </Chapter>

        {CHAPTERS.slice(1).map((c, k) => {
          const i = k + 1
          const cat = localCategory(categories.find((x) => x.id === c.id)!, lang)
          const extra = c.extra ? localCategory(categories.find((x) => x.id === c.extra)!, lang) : null
          return (
            <Chapter key={c.id} i={i} p={p}>
              <div className="container-x pb-[10svh] sm:pb-[11svh]">
                <div className="max-w-[34rem] rounded-[2rem] border border-white/25 bg-abyss/55 p-6 text-sand shadow-[0_30px_80px_-30px_rgba(0,0,0,.7)] backdrop-blur-2xl sm:p-8">
                  <p className="font-mono text-xs tracking-[0.25em] text-turq">{t('CAPÍTULO', 'CHAPTER')} {String(i + 1).padStart(2, '0')} · {countByCategory(c.id as CategoryId)} {t('experiencias', 'experiences')}</p>
                  <h2 className="mt-3 text-[clamp(2.1rem,6vw,3.6rem)] font-semibold leading-[0.98] tracking-tight">{cat.label}</h2>
                  <p className="mt-3 text-sand/80">{cat.blurb}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to={`/?c=${c.id}#experiencias`} className="btn-coral">{t('Ver planes', 'See plans')} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                    {extra && <Link to={`/?c=${c.extra}#experiencias`} className="btn-ghost-light">{extra.label}</Link>}
                  </div>
                </div>
              </div>
            </Chapter>
          )
        })}
      </div>
    </div>
  )
}
