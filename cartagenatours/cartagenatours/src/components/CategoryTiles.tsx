import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { categories, countByCategory, tours } from '../data/tours'
import { tourCover } from '../utils/tourImages'
import { SmartImage } from './SmartImage'
import { Reveal, RevealLines } from './Reveal'
import { cn } from '../utils/cn'
import { useLang } from '../i18n'
import { localCategory } from '../i18n/localize.ts'
import { Doodle } from './Doodles'

type Cat = (typeof categories)[number]

function Tile({ c: base, i, className, progress }: { c: Cat; i: number; className?: string; progress?: MotionValue<number> }) {
  const { lang, t } = useLang()
  const c = localCategory(base, lang)
  const sample = tours.find((t) => t.category === c.id)!
  const fallback = useMotionValue(0.5)
  const imgX = useTransform(progress ?? fallback, [0, 1], [`${-6 + i * 1.5}%`, `${6 - i * 1.5}%`])
  return (
    <Link
      to={`/?c=${c.id}#experiencias`}
      aria-label={`${c.label}: ${countByCategory(c.id)} ${t('experiencias', 'experiences')}`}
      className={cn('group relative block overflow-hidden rounded-[36px] text-sand shadow-[0_40px_80px_-40px_rgba(8,43,58,.7)]', className)}
    >
      <motion.div className="absolute -inset-x-[10%] inset-y-0" style={progress ? { x: imgX } : undefined}>
        <SmartImage image={tourCover(sample)} width={1200} sizes="(min-width:1024px) 40vw, 100vw" className="h-full w-full" imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-abyss/95 via-abyss/25 to-abyss/10" />
      <div className="absolute inset-0 bg-gradient-to-tr from-turq/0 to-sun/0 transition-all duration-700 group-hover:from-turq/25 group-hover:to-sun/25" />
      <span aria-hidden="true" className="absolute left-7 top-5 font-display text-[7rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(245,235,221,.55)]">
        0{i + 1}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-sun">{countByCategory(c.id)} {t('experiencias', 'experiences')}</p>
        <h3 className="font-display text-4xl leading-[0.95] sm:text-5xl">{c.label}</h3>
        <p className="mt-3 max-w-sm text-sm text-sand/85">{c.blurb}</p>
      </div>
      <span className="absolute right-6 top-6 grid h-14 w-14 place-items-center rounded-full bg-sand text-abyss transition duration-500 group-hover:rotate-45 group-hover:bg-sun">
        <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
      </span>
    </Link>
  )
}

function Heading() {
  const { t } = useLang()
  return (
    <div className="max-w-3xl">
      <Reveal>
        <p className="eyebrow mb-4">{t('Elige tu rumbo', 'Choose your course')}</p>
      </Reveal>
      <RevealLines
        className="text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1]"
        lines={[t('Mar, ciudad, fiesta', 'Sea, city, party'), <em key="e" className="text-ocean">{t('o todo a la vez.', 'or all at once.')}</em>]}
      />
    </div>
  )
}

/** Escritorio: el scroll vertical desplaza las categorías en horizontal (sección fija). Móvil: tarjetas apiladas. */
export function CategoryTiles() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const outer = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [travel, setTravel] = useState(0)
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -travel])
  const bar = useTransform(scrollYProgress, [0.04, 0.96], ['0%', '100%'])

  useEffect(() => {
    const measure = () => {
      const t = track.current
      if (t) setTravel(Math.max(0, t.scrollWidth - window.innerWidth + 120))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section id="planes" className="bg-sand">
      <Doodle kind="star" className="right-[6%] top-10 h-14 w-14" color="#40C9C2"  />
      <Doodle kind="shell" className="left-[4%] bottom-16 h-16 w-16" color="#0D5266"  />
      {/* móvil / tablet */}
      <div className={cn('py-20 sm:py-24', !reduce && 'lg:hidden')}>
        <div className="container-x">
          <div className="mb-10">
            <Heading />
          </div>
          <ul className={cn('grid gap-5 md:grid-cols-2', reduce && 'lg:grid-cols-3')}>
            {categories.map((c, i) => (
              <li key={c.id}>
                <Reveal delay={(i % 2) * 0.08} y={22}>
                  <Tile c={c} i={i} className="h-[22rem]" />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* escritorio: scroll horizontal fijo */}
      {!reduce && (
        <div ref={outer} className="relative hidden h-[420vh] lg:block">
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
            <div className="container-x mb-6 pt-24">
              <Heading />
            </div>
            <motion.div ref={track} style={{ x }} className="flex w-max gap-7 pl-[max(3rem,calc((100vw-1320px)/2+3rem))] pr-24">
              {categories.map((c, i) => (
                <Tile key={c.id} c={c} i={i} progress={scrollYProgress} className={cn('h-[50vh] shrink-0', i % 2 ? 'w-[34vw] max-w-[540px] translate-y-6' : 'w-[40vw] max-w-[640px] -translate-y-3')} />
              ))}
            </motion.div>
            <div className="container-x mt-10 flex items-center gap-4 pb-10 text-xs font-bold uppercase tracking-widest text-abyss/60">
              <span>{t('Desliza', 'Scroll')}</span>
              <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-abyss/15">
                <motion.span style={{ width: bar }} className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-turq via-sun to-coral" />
              </span>
              <span>06</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
