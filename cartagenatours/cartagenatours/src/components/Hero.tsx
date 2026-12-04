import { Link } from 'react-router-dom'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Pennants, Seagulls, SailingBoats, HudClock } from './Vibes'
import { ArrowDownRight, MapPin, Waves } from 'lucide-react'
import { getImage } from '../data/images'
import { site } from '../config/site'
import { SmartImage } from './SmartImage'
import { RevealLines } from './Reveal'
import { HeroBackdrop } from './HeroBackdrop'
import { Palm } from './Palm'
import { Magnetic } from './Magnetic'
import { useLang } from '../i18n'
import { localCategory } from '../i18n/localize.ts'
import { categories } from '../data/tours'

export function Hero() {
  const { lang, t } = useLang()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const floatY = useTransform(scrollYProgress, [0, 1], [0, -70])
  // luz que sigue al cursor (reflejo del sol en el agua)
  const mx = useSpring(useMotionValue(50), { stiffness: 60, damping: 20 })
  const my = useSpring(useMotionValue(55), { stiffness: 60, damping: 20 })
  const light = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, rgba(255,214,120,.28), rgba(64,201,194,.10) 45%, transparent 70%)`
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 100)
    my.set(((e.clientY - r.top) / r.height) * 100)
  }
  return (
    <section ref={ref} onPointerMove={onMove} id="inicio" className="relative isolate min-h-[100svh] overflow-hidden bg-abyss text-sand">
      <HeroBackdrop />
      <motion.div aria-hidden="true" style={{ background: light }} className="pointer-events-none absolute inset-0 -z-10 mix-blend-screen" />
      {/* burbujas y destellos que suben */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="absolute bottom-0 rounded-full border border-sand/40 bg-sand/10 motion-safe:animate-rise"
            style={{ left: `${(i * 61 + 7) % 100}%`, width: 6 + ((i * 7) % 16), height: 6 + ((i * 7) % 16), animationDelay: `${(i * 0.9) % 12}s`, animationDuration: `${11 + (i % 5) * 2}s` }}
          />
        ))}
      </div>
      {/* sol cálido + brisa */}
      <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-[34rem] w-[34rem] rounded-full bg-sun/40 blur-3xl motion-safe:animate-sunPulse" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-turq/25 to-transparent mix-blend-soft-light" />
      <Seagulls className="absolute inset-x-0 top-16 -z-10 h-[45%]" />
      <SailingBoats className="absolute inset-x-0 bottom-8 -z-[5] h-28" />
      <Pennants className="absolute inset-x-0 top-[3.6rem] -z-10 h-10 w-full text-sand sm:top-16 sm:h-14" />
      <Palm className="absolute -left-10 bottom-0 -z-10 h-[420px] w-[360px] opacity-70 sm:h-[520px] sm:w-[440px]" />
      <Palm flip className="absolute -right-12 bottom-0 -z-10 hidden h-[480px] w-[400px] opacity-60 md:block" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-abyss/90 via-abyss/20 to-abyss/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-abyss/85 via-abyss/30 to-transparent" />

      <div className="container-x grid min-h-[100svh] grid-cols-12 items-end gap-x-8 pb-28 pt-32 sm:pb-32 lg:pb-28">
        <motion.div style={reduce ? undefined : { y: textY, opacity: textOpacity }} className="col-span-12 lg:col-span-7 xl:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-sand/25 bg-abyss/30 px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-sun" aria-hidden="true" />
            {t(site.contact.locationLabel, 'Cartagena de Indias, Colombia')}
          </motion.p>

          <RevealLines
            as="h1"
            immediate
            delay={0.2}
            className="text-[clamp(2.7rem,10.4vw,5.2rem)] leading-[0.98] lg:text-[clamp(3.4rem,5.2vw,5.6rem)]"
            lineClassName="whitespace-nowrap"
            lines={[t('Cartagena', 'Cartagena is'), <span key="b">{t('se vive, ', 'lived, ')}<em className="text-shimmer">{t('no solo', 'not just')}</em></span>, t('se visita.', 'visited.')]}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-sand/85 sm:text-lg"
          >
            {t('Descubre el Caribe colombiano a través de experiencias inolvidables, paisajes extraordinarios y momentos que querrás repetir.', 'Discover the Colombian Caribbean through unforgettable experiences, extraordinary landscapes and moments you will want to repeat.')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Magnetic>
              <Link to="/#experiencias" className="btn-coral group">
                {t('Explorar experiencias', 'Explore experiences')}
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/#planear" className="btn-ghost-light">
                {t('Planear mi viaje', 'Plan my trip')}
              </Link>
            </Magnetic>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8 }} className="mt-8 flex flex-wrap items-center gap-2">
            <HudClock />
            {(['excursiones', 'baru', 'noche', 'beachclubs'] as const).map((id) => (
              <Link key={id} to={`/?c=${id}#experiencias`} className="rounded-full border border-sand/25 bg-abyss/35 px-3.5 py-1.5 text-xs font-bold text-sand/90 backdrop-blur transition hover:-translate-y-0.5 hover:border-sun hover:text-sun">
                {localCategory(categories.find((c) => c.id === id)!, lang).short}
              </Link>
            ))}
          </motion.div>
        </motion.div>

        {/* Composición lateral: arco + tarjetas flotantes (solo pantallas grandes) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={reduce ? undefined : { y: floatY }}
          className="relative col-span-5 hidden h-[560px] lg:block"
          aria-hidden="false"
        >
          <div className="absolute right-0 top-0 h-[520px] w-[330px] overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-sand/30 p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] backdrop-blur-sm">
            <SmartImage
              image={getImage('rosarioIsla')}
              width={800}
              sizes="330px"
              className="h-full w-full rounded-t-[999px] rounded-b-[20px]"
              priority
            />
          </div>

          <div aria-hidden="true" className="absolute left-[170px] top-10 grid h-32 w-32 place-items-center">
            <svg viewBox="0 0 120 120" className="absolute inset-0 text-sand motion-safe:animate-spinSlow">
              <defs>
                <path id="seal" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text fontSize="10" fontWeight="800" fill="currentColor">
                <textPath href="#seal" textLength="284" lengthAdjust="spacing">CARTAGENA DE INDIAS ✦ CARIBE ✦ </textPath>
              </text>
            </svg>
            <span className="grid h-16 w-16 place-items-center rounded-full bg-sun text-abyss shadow-lg">
              <Waves className="h-7 w-7" />
            </span>
          </div>

          <div className="absolute bottom-10 left-0 w-[250px] motion-safe:animate-floaty rounded-2xl border border-sand/20 bg-abyss/70 p-4 shadow-xl backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-turq/20 text-turq">
                <Waves className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-turq">{t('Archipiélago', 'Archipelago')}</p>
                <p className="font-display text-xl leading-tight">Islas del Rosario</p>
              </div>
            </div>
            <Link to="/tour/islas-del-rosario" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-sand/80 transition hover:text-coral">
              {t('Ver experiencia', 'View experience')} <ArrowDownRight className="-rotate-90 h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="absolute -bottom-2 right-24 h-24 w-24 motion-safe:animate-floaty [animation-delay:1.5s] overflow-hidden rounded-full border-2 border-sand/40 shadow-xl">
            <SmartImage image={getImage('torreReloj')} width={400} sizes="96px" className="h-full w-full" />
          </div>
        </motion.div>
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-0 leading-[0]">
        <div className="relative h-14 text-ocean sm:h-24">
          {[0.35, 0.6, 1].map((o, i) => (
            <svg key={i} viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-full w-[200%] motion-safe:animate-waveDrift" style={{ opacity: o, animationDuration: `${22 - i * 5}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}>
              <path d="M0 60c120-50 240 50 360 0s240-50 360 0V120H0z" fill="currentColor" />
              <path d="M720 60c120-50 240 50 360 0s240-50 360 0V120H720z" fill="currentColor" />
            </svg>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-24 right-8 hidden flex-col items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.3em] text-sand/70 xl:flex">
        <span>{t('Desliza', 'Scroll')}</span>
        <span className="relative block h-10 w-px overflow-hidden bg-sand/25">
          <span className="absolute inset-0 bg-sand motion-safe:animate-scrollLine" />
        </span>
      </div>
    </section>
  )
}
