import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Bookmark, BookmarkCheck } from 'lucide-react'
import { formatPrice, getCategory, type Tour } from '../data/tours'
import { tourCover } from '../utils/tourImages'
import { buildWhatsAppUrl, buildTourInterestMessage } from '../utils/whatsapp'
import { useSelection } from '../hooks/useSelection'
import { SmartImage } from './SmartImage'
import { WhatsAppIcon } from './Icons'
import { useLang } from '../i18n'
import { catColor } from '../utils/catColor'
import { localizeTour, localCategory, localFeature } from '../i18n/localize.ts'

/** Tarjeta de tour: foto, nombre, qué incluye y dos botones claros. */
export function TourCard({ tour: baseTour, index = 0 }: { tour: Tour; index?: number; variant?: string }) {
  const { lang, t } = useLang()
  const tour = localizeTour(baseTour, lang)
  const { has, toggle } = useSelection()
  const saved = has(tour.slug)
  const cat = localCategory(getCategory(tour.category), lang)
  const chips = tour.features.slice(0, 3)
  const col = catColor[tour.category]
  return (
    <motion.li className="flex" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -40px 0px' }} transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}>
      <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-abyss/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl" style={{ borderTop: `4px solid ${col.bg}` }}>
        <div className="relative">
          <Link to={`/tour/${tour.slug}`} className="block aspect-[4/3] overflow-hidden bg-sand" aria-label={tour.title}>
            <SmartImage image={tourCover(tour)} width={640} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          </Link>
          <span className="absolute left-3 top-3 max-w-[calc(100%-5rem)] truncate rounded-full px-3 py-1 text-[0.7rem] font-extrabold uppercase tracking-wider shadow-md" style={{ backgroundColor: col.bg, color: col.fg }}>{cat.short}</span>
          <button type="button" onClick={() => toggle(tour.slug)} aria-pressed={saved} aria-label={saved ? `${t('Quitar de mi selección', 'Remove from my selection')}: ${tour.title}` : `${t('Guardar en mi selección', 'Save to my selection')}: ${tour.title}`} className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-abyss shadow-sm transition hover:bg-white">
            {saved ? <BookmarkCheck className="h-5 w-5 text-ocean" /> : <Bookmark className="h-5 w-5" />}
          </button>
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <h3 className="font-display text-[1.15rem] leading-snug">
            <Link to={`/tour/${tour.slug}`} className="hover:text-ocean">{tour.title}</Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-abyss/70">{tour.shortDescription}</p>
          {chips.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {chips.map((f) => (
                <li key={f} className="rounded-full px-2.5 py-1 text-[0.72rem] font-bold" style={{ backgroundColor: `${col.bg}1A`, color: col.bg === '#F9A800' ? '#7A5200' : col.bg }}>{localFeature(f, lang)}</li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-sm font-semibold text-abyss/70">
            {tour.price ? `${t('Desde', 'From')} ${formatPrice(tour.price)}${tour.price.note ? ` · ${tour.price.note}` : ''}` : t('Consulta disponibilidad y precio', 'Ask for availability and price')}
          </p>
          <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
            <Link to={`/tour/${tour.slug}`} className="btn-ghost-dark !min-h-[44px] !px-3 !text-sm">{t('Ver detalle', 'Details')}</Link>
            <a href={buildWhatsAppUrl(buildTourInterestMessage(baseTour.title, lang))} target="_blank" rel="noopener noreferrer" className="btn-wa !min-h-[44px] !px-3 !text-sm">
              <WhatsAppIcon className="h-4 w-4" /> {t('Cotizar', 'Get a quote')}
            </a>
          </div>
        </div>
      </article>
    </motion.li>
  )
}
