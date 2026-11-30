import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, Phone } from 'lucide-react'
import { useRef } from 'react'
import { hotel } from '../config/hotel'
import { ButtonLink } from '../components/ui/Button'
import { Pending } from '../components/ui/Pending'
import { WhatsAppButton, waMsg } from '../components/ui/WhatsAppButton'
import { phoneUrl } from '../lib/channels'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.12])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const lines = ['Tu próxima estadía', 'en Paipa comienza aquí.']

  return (
    <section
      id="inicio"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest text-ivory"
    >
      {/* Fondo: fotografía real del hotel o, mientras llega, el paisaje gráfico de marca */}
      <m.div className="absolute inset-0 -z-10" style={{ y, scale }} aria-hidden={!hotel.heroPhoto.src}>
        {hotel.heroPhoto.src ? (
          <img
            src={hotel.heroPhoto.src}
            srcSet={hotel.heroPhoto.srcSmall ? `${hotel.heroPhoto.srcSmall} 800w, ${hotel.heroPhoto.src} 2000w` : undefined}
            sizes="100vw"
            alt={hotel.heroPhoto.alt}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        ) : (
          <HeroLandscape />
        )}
      </m.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/85 via-forest-deep/25 to-forest-deep/40" />

      {!hotel.heroPhoto.src && hotel.showPendingMarkers && (
        <div className="absolute right-5 top-24 hidden sm:block lg:right-12">
          <Pending light>Fotografía de fachada pendiente</Pending>
        </div>
      )}

      <m.div style={{ opacity: fade }} className="container-hotel relative pb-24 pt-36 sm:pb-28 lg:pb-32">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-4xl">
            <m.p
              className="text-[0.75rem] font-semibold tracking-[0.3em] text-sand"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease }}
            >
              HOTEL TUVALÚ · PAIPA, BOYACÁ
            </m.p>

            <h1 id="hero-title" className="mt-6 text-[clamp(2.75rem,8.2vw,6.6rem)] font-[340] leading-[0.98] tracking-[-0.03em]">
              {lines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <m.span
                    className="block"
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.1, delay: 0.3 + i * 0.14, ease }}
                  >
                    {line}
                  </m.span>
                </span>
              ))}
            </h1>

            <m.p
              className="mt-7 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ivory/85 sm:text-lg"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.75, ease }}
            >
              Disfruta de una experiencia de alojamiento acogedora, con comodidad, atención y una ubicación ideal para descubrir los encantos de Boyacá.
            </m.p>

            <m.div
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9, ease }}
            >
              <WhatsAppButton message={waMsg.general}>RESERVAR POR WHATSAPP</WhatsAppButton>
              <ButtonLink href={phoneUrl()} variant="outline-light">
                <Phone className="size-4" aria-hidden /> LLAMAR {hotel.contact.phoneDisplay}
              </ButtonLink>
            </m.div>
          </div>

          <m.dl
            className="hidden border-l border-ivory/25 pl-6 text-sm lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <div>
              <dt className="text-ivory/60">Habitaciones</dt>
              <dd className="font-serif text-3xl">{hotel.roomCount}</dd>
            </div>
            <div className="mt-5">
              <dt className="text-ivory/60">Recepción</dt>
              <dd className="font-serif text-3xl">24 horas</dd>
            </div>
            <div className="mt-5">
              <dt className="text-ivory/60">Reservas</dt>
              <dd className="mt-1 text-ivory/90">WhatsApp {hotel.contact.phoneDisplay}</dd>
            </div>
          </m.dl>
        </div>
      </m.div>

      <a
        href="#reservar"
        aria-label="Desplázate para consultar disponibilidad"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.25em] text-ivory/70 transition hover:text-ivory sm:flex"
      >
        DESCUBRE
        <m.span
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="size-4" />
        </m.span>
      </a>
    </section>
  )
}

/** Paisaje gráfico del altiplano: se muestra solo mientras no exista la fotografía real. */
function HeroLandscape() {
  return (
    <div className="topo-lines relative h-full w-full bg-[radial-gradient(120%_80%_at_70%_10%,#3d6355_0%,#233d35_55%,#182b25_100%)]">
      <svg className="absolute inset-x-0 bottom-0 h-[62%] w-full" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <circle cx="1120" cy="95" r="46" fill="#B66F52" opacity=".22" />
        <path d="M0 250 C 160 170 290 120 420 165 S 640 280 780 215 S 1030 70 1180 120 S 1380 210 1440 190 V560 H0Z" fill="#2c4b41" />
        <path d="M0 330 C 140 270 260 250 400 290 S 620 380 800 320 S 1060 210 1220 260 S 1400 330 1440 320 V560 H0Z" fill="#26443a" />
        <path d="M0 410 C 180 360 330 350 470 385 S 720 450 900 405 S 1180 330 1440 380 V560 H0Z" fill="#203a32" />
        <path d="M0 480 C 200 450 380 445 560 465 S 900 500 1100 470 S 1340 450 1440 460 V560 H0Z" fill="#1b322b" />
      </svg>
    </div>
  )
}
