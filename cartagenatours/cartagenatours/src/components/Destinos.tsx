import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { categories, countByCategory, type CategoryId } from '../data/tours'
import { getImage, type ImageKey } from '../data/images'
import { catColor } from '../utils/catColor'
import { useLang } from '../i18n'
import { localCategory } from '../i18n/localize.ts'
import { Reveal } from './Reveal'
import { SmartImage } from './SmartImage'

const photo: Record<CategoryId, ImageKey> = {
  excursiones: 'rosarioIsla',
  beachclubs: 'rosarioClub',
  baru: 'rosarioPlaya',
  noche: 'velero',
  cultura: 'calles',
  ciudades: 'torreReloj',
}

/** Mosaico de destinos: cada uno lleva a esa categoría de tours. */
export function Destinos() {
  const { lang, t } = useLang()
  return (
    <section id="destinos" className="relative overflow-hidden bg-navy py-16 text-white sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-coral/40 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-turq/25 blur-3xl" />
      <div className="container-x relative">
        <Reveal>
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-2 text-[0.74rem] font-bold uppercase tracking-[0.14em] text-turq"><span aria-hidden="true" className="h-1 w-8 rounded-full bg-turq" />{t('Destinos', 'Destinations')}</p>
            <h2 className="text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.08] !text-white">
              {t('¿A dónde quieres ', 'Where do you want ')}
              <em className="!text-turq">{t('llegar hoy?', 'to go today?')}</em>
            </h2>
            <p className="mt-4 text-base text-white/80 sm:text-lg">{t('Islas de aguas turquesa, playas de arena blanca, atardeceres en la bahía y la ciudad amurallada. Elige un destino y mira los tours.', 'Turquoise islands, white-sand beaches, sunsets on the bay and the walled city. Pick a destination and see the tours.')}</p>
          </div>
        </Reveal>
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const loc = localCategory(c, lang)
            const col = catColor[c.id]
            return (
              <li key={c.id}>
                <Reveal delay={(i % 3) * 0.08} y={24} className="h-full">
                  <Link to={`/?c=${c.id}#experiencias`} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl shadow-lg ring-1 ring-white/10 sm:aspect-[5/4]">
                    <SmartImage image={getImage(photo[c.id])} width={800} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-full w-full transition duration-700 group-hover:scale-105" alt="" />
                    <span aria-hidden="true" className="absolute inset-0" style={{ background: `linear-gradient(to top, ${col.bg}F2 0%, ${col.bg}66 38%, transparent 70%)` }} />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-navy shadow">{countByCategory(c.id)} tours</span>
                    <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-navy shadow transition group-hover:rotate-45 group-hover:bg-turq"><ArrowUpRight className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="absolute inset-x-0 bottom-0 p-5" style={{ color: col.fg }}>
                      <span className="block font-display text-2xl font-semibold leading-tight sm:text-[1.7rem]">{loc.label}</span>
                      <span className="mt-1 block text-sm opacity-90">{loc.blurb}</span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
