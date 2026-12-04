import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { categories, countByCategory, type CategoryId } from '../data/tours'
import { useLang } from '../i18n'
import { localCategory } from '../i18n/localize.ts'
import { RevealLines, Reveal } from './Reveal'

/** Rutas (en el espacio del mapa 1000×640). Las lanchas navegan por ellas. */
const ROUTES = {
  rosario: 'M452 192C540 262 590 330 660 418',
  baru: 'M446 194C540 270 540 390 492 470C470 508 446 524 418 528',
  noche: 'M452 188C500 205 520 232 500 262C480 285 440 270 430 226',
}

type Pin = { id: CategoryId; x: number; y: number; label: [string, string]; dx?: number; dy?: number }
const PINS: Pin[] = [
  { id: 'noche', x: 478, y: 222, label: ['Bahía', 'Bay'], dx: 18, dy: 4 },
  { id: 'excursiones', x: 620, y: 372, label: ['Islas del Rosario', 'Rosario Islands'], dx: 18, dy: 4 },
  { id: 'beachclubs', x: 735, y: 452, label: ['Beach clubs', 'Beach clubs'], dx: 18, dy: 4 },
  { id: 'baru', x: 418, y: 528, label: ['Playa Blanca', 'Playa Blanca'], dx: -18, dy: 4 },
  { id: 'cultura', x: 790, y: 92, label: ['Volcán del Totumo', 'Totumo Volcano'], dx: -18, dy: 4 },
  { id: 'ciudades', x: 930, y: 52, label: ['Santa Marta ↗', 'Santa Marta ↗'], dx: -18, dy: 4 },
]

/** Lancha con vela (se orienta sola según la ruta). */
function Boat({ path, dur, begin = '0s', scale = 1, reverse }: { path: string; dur: string; begin?: string; scale?: number; reverse?: boolean }) {
  return (
    <g>
      <g transform={`scale(${scale})`}>
        <path d="M-14 4h28l-5 7h-18z" fill="#082B3A" />
        <path d="M0 3V-20L-11 1z" fill="#FFFFFF" />
        <path d="M2 3V-13L12 3z" fill="#FFC857" />
        <ellipse cx="-16" cy="8" rx="8" ry="2" fill="#fff" opacity=".35" />
      </g>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" rotate="0" keyPoints={reverse ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear">
        <mpath href={`#${path}`} />
      </animateMotion>
    </g>
  )
}

export function MapSection() {
  const { lang, t } = useLang()
  const nav = useNavigate()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<CategoryId>('excursiones')
  const [narrow, setNarrow] = useState(false)
  const touch = useRef(false)
  useEffect(() => {
    const on = () => setNarrow(window.innerWidth < 700)
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])
  const cat = localCategory(categories.find((c) => c.id === active)!, lang)

  return (
    <section id="mapa" className="relative bg-gradient-to-b from-ocean to-abyss py-24 text-sand sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)', backgroundSize: '56px 56px', maskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)' }} />
      <div className="container-x relative">
        <div className="mb-12 max-w-2xl">
          <Reveal>
            <p className="eyebrow mb-4 !text-turq">{t('Mapa de aventuras', 'Adventure map')}</p>
          </Reveal>
          <RevealLines
            className="text-[clamp(2.29rem,4.5vw,3.84rem)] font-medium leading-[0.98] tracking-tight"
            lines={[t('Elige un punto', 'Pick a spot'), <em key="e" className="font-normal text-sun">{t('y zarpamos.', 'and we sail.')}</em>]}
          />
          <Reveal delay={0.1}>
            <p className="mt-6 text-sand/75">{t('Toca un destino del mapa para ver los planes que salen hacia allá. Las lanchas ya van en camino.', 'Tap a spot on the map to see the plans that head there. The boats are already on their way.')}</p>
          </Reveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div ref={ref} className="relative lg:col-span-8">
            <div className="relative overflow-hidden rounded-[2rem] border border-sand/20 bg-[#06384a] shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(64,201,194,.28),transparent_55%)]" />
              <svg viewBox="0 0 1000 640" className="relative block w-full" role="group" aria-label={t('Mapa ilustrado de Cartagena y las islas', 'Illustrated map of Cartagena and the islands')}>
                <defs>
                  <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#F5EBDD" />
                    <stop offset="1" stopColor="#E3CFA6" />
                  </linearGradient>
                  <pattern id="sea-lines" width="80" height="26" patternUnits="userSpaceOnUse">
                    <path d="M0 13c10-8 20-8 30 0s20 8 30 0 14-5 20 0" fill="none" stroke="#7FDAD4" strokeOpacity=".22" strokeWidth="2" strokeLinecap="round" />
                  </pattern>
                  <filter id="soft"><feGaussianBlur stdDeviation="6" /></filter>
                </defs>

                <rect width="1000" height="640" fill="url(#sea-lines)" />
                <motion.rect width="1000" height="640" fill="url(#sea-lines)" opacity=".7" animate={reduce ? undefined : { x: [0, -80] }} transition={{ duration: 9, repeat: Infinity, ease: 'linear' }} />

                {/* costa */}
                <path d="M0 0H1000V120C930 142 880 112 820 136C760 160 700 150 640 138C600 130 572 160 545 176C525 186 505 158 482 170C458 182 442 232 408 234C386 234 382 192 376 166C350 130 300 152 250 142C170 126 90 150 0 136Z" fill="url(#land)" stroke="#082B3A" strokeWidth="3" strokeLinejoin="round" />
                <path d="M0 136C90 150 170 126 250 142C300 152 350 130 376 166C382 192 386 234 408 234" fill="none" stroke="#7FDAD4" strokeWidth="9" strokeOpacity=".35" filter="url(#soft)" />
                {/* ciudad amurallada */}
                <g transform="translate(404 150)" fill="#FFC857" stroke="#082B3A" strokeWidth="2">
                  <rect x="-14" y="-12" width="9" height="12" fill="#40C9C2" /><rect x="-3" y="-18" width="9" height="18" /><rect x="8" y="-10" width="9" height="10" fill="#E4572E" opacity="0" /><rect x="8" y="-10" width="9" height="10" fill="#8FD6A8" />
                </g>
                <text x="372" y="112" className="fill-abyss" fontSize="30" fontFamily="Yellowtail, cursive">Cartagena</text>

                {/* islas */}
                <ellipse cx="520" cy="262" rx="34" ry="20" transform="rotate(-18 520 262)" fill="url(#land)" stroke="#082B3A" strokeWidth="3" />
                <path d="M338 336C386 312 456 334 474 388C492 436 472 484 436 518C410 544 388 540 380 520C366 482 338 470 318 430C298 390 310 350 338 336Z" fill="url(#land)" stroke="#082B3A" strokeWidth="3" strokeLinejoin="round" />
                <text x="340" y="420" className="fill-abyss/70" fontSize="26" fontFamily="Yellowtail, cursive">Barú</text>
                {[
                  [640, 408, 30, 16], [694, 436, 24, 12], [724, 396, 20, 12], [764, 452, 26, 14], [606, 464, 22, 12], [662, 488, 26, 13], [720, 490, 16, 9],
                ].map(([cx, cy, rx, ry], i) => (
                  <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${(i * 23) % 40 - 20} ${cx} ${cy})`} fill="url(#land)" stroke="#082B3A" strokeWidth="2.5" />
                ))}
                {/* palmeritas */}
                {[[640, 400], [726, 388], [766, 444], [370, 380], [350, 450]].map(([x, y], i) => (
                  <g key={i} transform={`translate(${x} ${y})`} stroke="#082B3A" strokeWidth="1.8" fill="#2FA866">
                    <path d="M0 0v-14" fill="none" /><path d="M0 -14c-9-6-14-2-16 2 8-2 11-1 16-2zM0 -14c9-6 14-2 16 2-8-2-11-1-16-2zM0 -14c-2-8 2-12 6-12-3 3-3 7-6 12z" />
                  </g>
                ))}
                <text x="560" y="520" className="fill-turq" fontSize="30" fontFamily="Yellowtail, cursive" opacity=".85">{t('Islas del Rosario', 'Rosario Islands')}</text>

                {/* rutas: se trazan al hacer scroll */}
                {Object.entries(ROUTES).map(([k, d]) => (
                  <g key={k}>
                    <path id={`route-${k}`} d={d} fill="none" stroke="transparent" />
                    <motion.path d={d} fill="none" stroke="#FFC857" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1 11" pathLength={1} style={reduce ? undefined : { pathLength: draw }} />
                  </g>
                ))}

                {/* lanchas */}
                <Boat path="route-rosario" dur="16s" scale={1.3} />
                <Boat path="route-rosario" dur="16s" begin="-8s" scale={1} reverse />
                <Boat path="route-baru" dur="18s" begin="-4s" scale={1.2} />
                <Boat path="route-noche" dur="9s" scale={0.9} />
                <path id="route-ambient" d="M-30 590C200 560 360 610 560 580S860 560 1030 600" fill="none" />
                <Boat path="route-ambient" dur="30s" scale={1.4} />

                {/* rosa de los vientos */}
                <g transform="translate(900 560)" fill="none" stroke="#F5EBDD" strokeOpacity=".7" strokeWidth="2">
                  <circle r="34" /><path d="M0 -44V44M-44 0H44" /><path d="M0 -34l8 34-8 34-8-34z" fill="#F5EBDD" fillOpacity=".25" />
                  <text y="-50" textAnchor="middle" fill="#F5EBDD" stroke="none" fontSize="16" fontWeight="800">N</text>
                </g>

                {/* pines */}
                {PINS.map((p) => {
                  const on = p.id === active
                  const c = localCategory(categories.find((x) => x.id === p.id)!, lang)
                  return (
                    <g
                      key={p.id}
                      tabIndex={0}
                      role="link"
                      aria-label={`${c.label}: ${countByCategory(p.id)}`}
                      className="cursor-pointer outline-none"
                      onPointerDown={(e) => { touch.current = e.pointerType === 'touch' }}
                      onMouseEnter={() => !touch.current && setActive(p.id)}
                      onFocus={() => setActive(p.id)}
                      onClick={() => (touch.current && active !== p.id ? setActive(p.id) : nav(`/?c=${p.id}#experiencias`))}
                      onKeyDown={(e) => e.key === 'Enter' && nav(`/?c=${p.id}#experiencias`)}
                    >
                      <circle cx={p.x} cy={p.y} r="26" fill="#FFC857" opacity={on ? 0.35 : 0.12}>
                        {!reduce && <animate attributeName="r" values="14;30;14" dur="2.6s" repeatCount="indefinite" />}
                      </circle>
                      <circle cx={p.x} cy={p.y} r={narrow ? (on ? 18 : 14) : on ? 11 : 8} fill={on ? '#FFC857' : '#F5EBDD'} stroke="#082B3A" strokeWidth="3" style={{ transition: 'r .25s' }} />
                      <g transform={`translate(${p.x + (p.dx ?? 18)} ${p.y + (p.dy ?? 4)})`}>
                        <text textAnchor={(p.dx ?? 18) < 0 ? 'end' : 'start'} fontSize={narrow ? 31 : 17} fontWeight="800" fill="#F5EBDD" stroke="#082B3A" strokeWidth={narrow ? 8 : 5} paintOrder="stroke" strokeLinejoin="round">
                          {t(p.label[0], p.label[1])}
                        </text>
                      </g>
                    </g>
                  )
                })}
              </svg>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
                <div className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full motion-safe:animate-spinSlow" style={{ background: 'conic-gradient(from 0deg, rgba(64,201,194,.28), rgba(64,201,194,0) 22%)', animationDuration: '9s' }} />
              </div>
              <div className="pointer-events-none absolute left-5 top-4 hidden rounded-full sm:block bg-abyss/70 px-3 py-1 font-mono text-[0.65rem] tracking-widest text-turq backdrop-blur">10.39°N · 75.48°W</div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-[2rem] border border-sand/20 bg-abyss/60 p-7 backdrop-blur-xl">
              <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                <p className="font-mono text-xs tracking-widest text-turq">{countByCategory(active)} {t('experiencias', 'experiences')}</p>
                <h3 className="mt-2 font-display text-3xl leading-tight">{cat.label}</h3>
                <p className="mt-3 text-sand/75">{cat.blurb}</p>
                <Link to={`/?c=${active}#experiencias`} className="btn-coral mt-6">
                  {t('Ver experiencias', 'See experiences')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
              <ul className="mt-7 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <li key={c.id}>
                    <button type="button" onClick={() => setActive(c.id)} aria-pressed={c.id === active} className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${c.id === active ? 'border-sun bg-sun text-abyss' : 'border-sand/25 text-sand/80 hover:border-sand'}`}>
                      {localCategory(c, lang).short}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
