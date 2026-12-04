import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { site } from '../config/site'
import { useLang } from '../i18n'
import { getImage, imageSrc, type ImageKey } from '../data/images'

let played = false // la entrada se ve en cada carga de la página
const STEP = 1.2 // segundos por foto
const SLIDES: { key: ImageKey; es: string; en: string; sub: [string, string]; grad: string }[] = [
  { key: 'bandera', es: 'Castillo de San Felipe', en: 'San Felipe Castle', sub: ['La fortaleza que vigila la bahía', 'The fortress watching over the bay'], grad: 'from-[#0D5266] to-[#40C9C2]' },
  { key: 'iglesiaReloj', es: 'Centro histórico', en: 'Historic center', sub: ['Murallas, plazas y balcones', 'Walls, plazas and balconies'], grad: 'from-[#2E8FB8] to-[#F7E3B0]' },
  { key: 'velero', es: 'Bahía de Cartagena', en: 'Cartagena Bay', sub: ['Zarpamos con el viento a favor', 'We set sail with the wind behind us'], grad: 'from-[#082B3A] to-[#2E8FB8]' },
  { key: 'rosarioIsla', es: 'Islas del Rosario', en: 'Rosario Islands', sub: ['Agua turquesa a una hora de la ciudad', 'Turquoise water close to the city'], grad: 'from-[#0D5266] to-[#40C9C2]' },
  { key: 'rosarioPlaya', es: 'Playas del Caribe', en: 'Caribbean beaches', sub: ['Arena clara, mar tranquilo', 'Soft sand, calm sea'], grad: 'from-[#40C9C2] to-[#FFE9A8]' },
]
const DONE_AT = SLIDES.length * STEP + 3.1

function Wave({ color, delay, dur }: { color: string; delay: number; dur: string }) {
  return (
    <motion.div className="absolute inset-x-0 bottom-0 h-[120%]" style={{ color }} initial={{ y: '102%' }} animate={{ y: '-12%' }} transition={{ duration: 1.6, delay, ease: [0.45, 0, 0.2, 1] }}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute -top-px left-0 h-14 w-[200%] motion-safe:animate-waveDrift sm:h-24" style={{ animationDuration: dur }}>
        <path d="M0 60c120-50 240 50 360 0s240-50 360 0V120H0z" fill="currentColor" />
        <path d="M720 60c120-50 240 50 360 0s240-50 360 0V120H720z" fill="currentColor" />
      </svg>
      <div className="absolute inset-x-0 top-12 bottom-0 bg-current sm:top-20" />
    </motion.div>
  )
}

export function Intro() {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => !played)
  const [idx, setIdx] = useState(0)
  const [brand, setBrand] = useState(false)
  const [loaded, setLoaded] = useState<Record<number, boolean>>({})

  const done = () => {
    played = true
    setShow(false)
  }

  useEffect(() => {
    if (!show) return
    if (reduce) {
      done()
      return
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timers: ReturnType<typeof setTimeout>[] = []
    SLIDES.forEach((_, i) => i > 0 && timers.push(setTimeout(() => setIdx(i), i * STEP * 1000)))
    timers.push(setTimeout(() => setBrand(true), SLIDES.length * STEP * 1000))
    timers.push(setTimeout(done, DONE_AT * 1000))
    return () => {
      timers.forEach(clearTimeout)
      document.body.style.overflow = prev
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, reduce])

  // Origen del "sol": sube con cada foto
  const sunY = (i: number) => 84 - i * 11

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" role="dialog" aria-label={`${t('Bienvenido a', 'Welcome to')} ${site.name}`} className="fixed inset-0 z-[100] overflow-hidden bg-[#04141F]" exit={{ opacity: 0, transition: { duration: 0.8, delay: 0.1 } }}>
          {/* fotos: cada una se abre desde el sol, como un amanecer */}
          {SLIDES.map((s, i) => {
            const open = idx >= i
            const asset = getImage(s.key)
            return (
              <motion.div
                key={s.key}
                className={`absolute inset-0 bg-gradient-to-b ${s.grad}`}
                style={{ zIndex: i + 1 }}
                initial={{ clipPath: `circle(0% at 50% ${sunY(i)}%)` }}
                animate={{ clipPath: open ? `circle(150% at 50% ${sunY(i)}%)` : `circle(0% at 50% ${sunY(i)}%)` }}
                transition={{ duration: 1.05, ease: [0.5, 0, 0.15, 1] }}
              >
                <motion.img
                  src={imageSrc(asset, 1200)}
                  alt=""
                  decoding="async"
                  onLoad={() => setLoaded((l) => ({ ...l, [i]: true }))}
                  onError={() => undefined}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: asset.focus ?? '50% 50%' }}
                  initial={{ scale: 1.25, opacity: 0 }}
                  animate={open ? { scale: 1.02, opacity: loaded[i] ? 1 : 0 } : { scale: 1.25, opacity: 0 }}
                  transition={{ scale: { duration: STEP * 3, ease: 'easeOut' }, opacity: { duration: 0.5 } }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04141F]/85 via-[#04141F]/10 to-[#04141F]/45" />
              </motion.div>
            )
          })}

          {/* el sol */}
          <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 z-[20] -translate-x-1/2 -translate-y-1/2" animate={{ top: `${sunY(Math.min(idx, SLIDES.length - 1))}%` }} transition={{ duration: 1, ease: [0.5, 0, 0.15, 1] }}>
            <div className="relative h-20 w-20 sm:h-28 sm:w-28">
              <div className="absolute inset-0 rounded-full bg-[#FFE28A] shadow-[0_0_90px_40px_rgba(255,214,120,.65)]" />
              <motion.span key={idx} className="absolute inset-0 rounded-full border-2 border-[#FFE28A]" initial={{ scale: 1, opacity: 0.9 }} animate={{ scale: 5, opacity: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} />
            </div>
          </motion.div>

          {/* progreso tipo historias */}
          <div className="absolute inset-x-5 top-5 z-[30] flex gap-1.5 pr-24">
            {SLIDES.map((_, i) => (
              <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                <motion.span className="block h-full origin-left bg-white" initial={{ scaleX: 0 }} animate={{ scaleX: idx > i || brand ? 1 : idx === i ? 1 : 0 }} transition={{ duration: idx === i ? STEP : 0.2, ease: 'linear' }} />
              </span>
            ))}
          </div>
          <button type="button" onClick={done} className="absolute right-4 top-3 z-[30] rounded-full bg-black/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur transition active:scale-95">
            {t('Saltar', 'Skip')}
          </button>

          {/* títulos */}
          <AnimatePresence mode="wait">
            {!brand && (
              <motion.div key={idx} className="absolute inset-x-0 bottom-[11%] z-[30] px-6 text-white sm:bottom-[14%] sm:px-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45 }}>
                <p className="font-mono text-[0.7rem] tracking-[0.3em] text-[#FFE28A]">{String(idx + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}</p>
                <h2 className="mt-2 text-[clamp(2.2rem,10vw,4.6rem)] font-bold leading-[0.95] tracking-tight [text-shadow:0_4px_30px_rgba(0,0,0,.6)]">{lang === 'en' ? SLIDES[idx].en : SLIDES[idx].es}</h2>
                <p className="mt-2 max-w-md text-base text-white/85">{t(SLIDES[idx].sub[0], SLIDES[idx].sub[1])}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* marca */}
          {brand && (
            <motion.div className="absolute inset-0 z-[40] grid place-items-center bg-[#04141F]/70 text-center text-white backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <div>
                <motion.p className="font-script text-6xl sm:text-8xl" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15, duration: 0.7 }}>{site.shortName}</motion.p>
                <motion.p className="mt-2 text-[0.68rem] font-bold uppercase tracking-[0.26em] sm:text-xs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>{t('Cartagena de Indias · Caribe colombiano', 'Cartagena de Indias · Colombian Caribbean')}</motion.p>
              </div>
            </motion.div>
          )}

          {/* olas que abren la página */}
          {brand && (
            <div className="absolute inset-0 z-[50]">
              <Wave color="#40C9C2" delay={0.9} dur="7s" />
              <Wave color="#0D5266" delay={1.3} dur="9s" />
              <Wave color="#04141F" delay={1.7} dur="11s" />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
