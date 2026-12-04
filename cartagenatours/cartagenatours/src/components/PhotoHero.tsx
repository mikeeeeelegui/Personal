import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight } from 'lucide-react'
import { getImage, imageSrc, type ImageKey } from '../data/images'
import { defaultWhatsAppUrl } from '../utils/whatsapp'
import { useLang } from '../i18n'
import { SmartImage } from './SmartImage'
import { WhatsAppIcon } from './Icons'
import { cn } from '../utils/cn'

const DURATION = 5600 // ms por foto
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']

/** Cada foto es un "capítulo" con su propio título. */
const CHAPTERS: { key: ImageKey; title: [string, string, string]; text: [string, string, string]; pos: string }[] = [
  { key: 'bandera', title: ['Historia frente al mar', 'History by the sea', 'L’histoire face à la mer'], text: ['Murallas que cuentan siglos de aventuras.', 'Walls that tell centuries of adventures.', 'Des remparts qui racontent des siècles d’aventures.'], pos: '50% 40%' },
  { key: 'hero', title: ['Una ciudad que enamora', 'A city you fall for', 'Une ville qui séduit'], text: ['Calles, plazas y balcones llenos de color.', 'Streets, plazas and balconies full of color.', 'Rues, places et balcons pleins de couleurs.'], pos: '50% 45%' },
  { key: 'torreReloj', title: ['Entra por la puerta del reloj', 'Enter through the clock gate', 'Entrez par la porte de l’horloge'], text: ['El centro histórico te espera para recorrerlo a pie.', 'The historic center is waiting to be explored on foot.', 'Le centre historique vous attend, à parcourir à pied.'], pos: '50% 35%' },
  { key: 'calles', title: ['Color en cada esquina', 'Color on every corner', 'De la couleur à chaque coin de rue'], text: ['Arte, música y vida de barrio.', 'Art, music and neighborhood life.', 'Art, musique et vie de quartier.'], pos: '50% 50%' },
  { key: 'santoDomingo', title: ['Rincones para perderse', 'Corners to get lost in', 'Des coins où se perdre'], text: ['Plazas coloniales con sabor caribeño.', 'Colonial plazas with a Caribbean flavor.', 'Des places coloniales à la saveur caribéenne.'], pos: '50% 40%' },
  { key: 'murallaVista', title: ['El mejor atardecer', 'The best sunset', 'Le plus beau coucher de soleil'], text: ['Sube a las murallas y mira cómo cambia el cielo.', 'Climb the walls and watch the sky change.', 'Montez sur les remparts et regardez le ciel changer.'], pos: '50% 55%' },
  { key: 'velero', title: ['Zarpa con nosotros', 'Set sail with us', 'Embarquez avec nous'], text: ['La bahía se descubre mejor desde el agua.', 'The bay is best discovered from the water.', 'La baie se découvre mieux depuis l’eau.'], pos: '50% 55%' },
  { key: 'rosarioIsla', title: ['Rumbo al azul turquesa', 'Heading for turquoise blue', 'Cap sur le bleu turquoise'], text: ['Islas, playas y un horizonte que invita a seguir navegando.', 'Islands, beaches and a horizon that invites you to keep sailing.', 'Des îles, des plages et un horizon qui invite à naviguer encore.'], pos: '50% 50%' },
  { key: 'rosarioPlaya', title: ['Arena clara, mar tranquilo', 'Soft sand, calm sea', 'Sable clair, mer calme'], text: ['Un día entero para no pensar en nada.', 'A whole day to think about nothing.', 'Une journée entière pour ne penser à rien.'], pos: '50% 55%' },
]

export function PhotoHero() {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [visible, setVisible] = useState(true)
  const n = CHAPTERS.length
  const go = useCallback((to: number) => setI(((to % n) + n) % n), [n])

  useEffect(() => {
    const on = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])
  useEffect(() => {
    if (!visible) return
    const id = setTimeout(() => go(i + 1), DURATION)
    return () => clearTimeout(id)
  }, [i, visible, go])
  useEffect(() => {
    const img = new Image()
    img.src = imageSrc(getImage(CHAPTERS[(i + 1) % n].key), 1800)
  }, [i, n])

  const cur = CHAPTERS[i]
  const L = lang === 'en' ? 1 : lang === 'fr' ? 2 : 0
  return (
    <section id="inicio" aria-roledescription="carousel" aria-label="Mundo Artes Tours" className="relative isolate overflow-hidden bg-gradient-to-br from-navy via-coral to-[#27B5D6]">
      <div className="relative h-[100svh] min-h-[600px] w-full overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div key={cur.key} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: 'easeInOut' }}>
            <motion.div className="h-full w-full" initial={{ scale: reduce ? 1 : 1.12 }} animate={{ scale: 1 }} transition={{ duration: (DURATION + 1200) / 1000, ease: 'linear' }}>
              <SmartImage image={{ ...getImage(cur.key), focus: cur.pos }} width={1800} sizes="100vw" priority className="h-full w-full" alt="" />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Degradados de color: dan lectura al texto y un tono cálido de marca */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-navy/30" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy/60 via-transparent to-turq/10" />

        <div className="container-x absolute inset-x-0 bottom-0 z-10 pb-24 sm:pb-32">
          <h1 className="sr-only">Mundo Artes Tours — {t('tours y experiencias en Cartagena de Indias', 'tours and experiences in Cartagena de Indias')}</h1>
          <AnimatePresence mode="wait">
            <motion.div key={cur.key} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <p className="mb-3 flex items-center gap-3 text-[0.8rem] font-extrabold uppercase tracking-[0.28em] text-turq sm:text-sm">
                <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-turq" />
                {t('Capítulo', 'Chapter', 'Chapitre')} {ROMAN[i]}
              </p>
              <p role="presentation" className="max-w-4xl font-display text-[clamp(2.1rem,7.5vw,5rem)] font-semibold leading-[1.02] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,.35)]">{cur.title[L]}</p>
              <p className="mt-3 max-w-xl text-base text-white/90 sm:text-xl">{cur.text[L]}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
            <Link to="/#experiencias" className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-turq px-5 text-[0.9rem] font-extrabold text-navy shadow-lg transition hover:bg-sun sm:min-h-[52px] sm:px-7 sm:text-base">
              {t('Ver los tours', 'See the tours', 'Voir les tours')} <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </Link>
            <a href={defaultWhatsAppUrl(lang)} target="_blank" rel="noopener noreferrer" className="btn-wa !min-h-[44px] !px-5 !text-[0.9rem] sm:!min-h-[52px] sm:!px-7 sm:!text-base">
              <WhatsAppIcon className="h-5 w-5" /> {t('Cotizar', 'Get a quote')}<span className="hidden sm:inline">{t(' por WhatsApp', ' on WhatsApp')}</span>
            </a>
          </div>
        </div>

        {/* Capítulos (barra vertical a la derecha) */}
        <ul className="absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-2 sm:flex lg:right-6" aria-label={t('Elegir foto', 'Choose photo')}>
          {CHAPTERS.map((c, k) => (
            <li key={c.key}>
              <button type="button" onClick={() => go(k)} aria-label={`${t('Capítulo', 'Chapter', 'Chapitre')} ${ROMAN[k]}`} aria-current={k === i} className="group grid h-5 w-4 place-items-center">
                <span className={cn('block w-1.5 overflow-hidden rounded-full bg-white/35 transition-all', k === i ? 'h-8' : 'h-3 group-hover:bg-white/70')}>
                  {k === i && <span key={`on-${i}`} className="block w-full rounded-full bg-turq motion-safe:animate-heroProgressV" style={{ animationDuration: `${DURATION}ms`, animationPlayState: visible ? 'running' : 'paused' }} />}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {/* En celular: puntos abajo */}
        <ul className="absolute inset-x-0 bottom-20 z-10 flex justify-center gap-1.5 sm:hidden" aria-hidden="true">
          {CHAPTERS.map((c, k) => (
            <li key={c.key} className={cn('h-1.5 rounded-full transition-all', k === i ? 'w-6 bg-turq' : 'w-1.5 bg-white/50')} />
          ))}
        </ul>
      </div>

      {/* Ola de transición hacia el contenido */}
      <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] z-10 h-12 w-full sm:h-20">
        <path d="M0 50c120 30 240 36 360 22s240-50 360-50 240 36 360 46 240-4 360-30v52H0z" fill="#ffffff" />
        <path d="M0 62c140 24 260 26 380 12s230-40 350-38 250 34 370 40 230-8 340-26v40H0z" fill="#ffffff" opacity=".6" />
      </svg>
    </section>
  )
}
