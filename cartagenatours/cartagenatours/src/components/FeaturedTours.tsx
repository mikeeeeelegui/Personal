import { featuredTours } from '../data/tours'
import { TourCard } from './TourCard'
import { Reveal, RevealLines } from './Reveal'
import { useLang } from '../i18n'
import { Doodle } from './Doodles'

export function FeaturedTours() {
  const { t } = useLang()
  const list = featuredTours()
  if (!list.length) return null
  const [first, second, ...rest] = list
  const slot = '[&>li]:h-full'
  return (
    <section id="destacados" className="overflow-hidden relative bg-abyss py-24 text-sand sm:py-32">
      <Doodle kind="fish" className="left-[3%] top-24 h-16 w-16" color="#40C9C2"  />
      <Doodle kind="bubble" className="right-[5%] bottom-24 h-12 w-12" color="#FFC857"  />
      <div className="container-x">
        <div className="mb-12 max-w-3xl">
          <Reveal>
            <p className="eyebrow mb-4 !text-turq">{t('Selección destacada', 'Featured selection')}</p>
          </Reveal>
          <RevealLines
            className="text-[clamp(2.29rem,4.8vw,4.00rem)] font-medium leading-[0.98] tracking-tight"
            lines={[t('Para empezar,', 'To start with,'), <em key="e" className="font-normal text-coral">{t('nuestros favoritos.', 'our favorites.')}</em>]}
          />
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          <ul className={`lg:col-span-7 ${slot}`}>
            <TourCard tour={first} />
          </ul>
          {second && (
            <ul className={`lg:col-span-5 ${slot}`}>
              <TourCard tour={second} index={1} />
            </ul>
          )}
          {rest.map((t, i) => (
            <ul key={t.slug} className={`lg:col-span-4 ${slot}`}>
              <TourCard tour={t} index={i + 2} />
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
