import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import { ArrowLeft, Backpack, Play, Bookmark, BookmarkCheck, Bus, Check, Expand, Info, Lightbulb, MapPin, Tag, X } from 'lucide-react'
import { formatPrice, getCategory, getTour, tours } from '../data/tours'
import { site } from '../config/site'
import { tourGallery } from '../utils/tourImages'
import { useSelection } from '../hooks/useSelection'
import { cn } from '../utils/cn'
import type { ImageAsset } from '../data/images'
import { SmartImage } from '../components/SmartImage'
import { QuoteForm } from '../components/QuoteForm'
import { Lightbox } from '../components/Gallery'
import { Reveal } from '../components/Reveal'
import { TourCard } from '../components/TourCard'
import NotFound from './NotFound'
import { useLang } from '../i18n'
import { localizeTour, localCategory, localFeature } from '../i18n/localize.ts'

export default function TourPage() {
  const { slug = '' } = useParams()
  const { lang, t } = useLang()
  const baseTour = getTour(slug)
  const tour = baseTour ? localizeTour(baseTour, lang) : undefined
  const { has, toggle } = useSelection()
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const trigger = useRef<HTMLElement | null>(null)

  useEffect(() => setActive(0), [slug])
  useEffect(() => {
    if (!tour) return
    document.title = `${tour.title} | ${site.name}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', tour.shortDescription)
    return () => {
      document.querySelector('meta[name="description"]')?.setAttribute('content', lang === 'en' ? site.descriptionEn : lang === 'fr' ? site.descriptionFr : site.description)
    }
  }, [tour, lang])

  if (!tour) return <NotFound />

  const cat = localCategory(getCategory(tour.category), lang)
  const items = tourGallery(tour)
  const photoIdx = items.map((it, i) => (it.kind === 'image' ? i : -1)).filter((i) => i >= 0)
  const lightPhotos = photoIdx.map((i) => (items[i] as { kind: 'image'; image: ImageAsset }).image)
  const current = items[Math.min(active, items.length - 1)]
  const saved = has(tour.slug)
  const related = tours.filter((x) => x.slug !== tour.slug && x.category === tour.category).slice(0, 3)

  return (
    <article className="bg-white">
      <header className="border-b border-abyss/10 bg-gradient-to-b from-[#EEF5FC] to-white pb-8 pt-6 sm:pb-12 sm:pt-8">
        <div className="container-x">
          <Link to={`/?c=${tour.category}#experiencias`} className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-ocean hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {cat.label}
          </Link>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-white px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-ocean ring-1 ring-abyss/10">{cat.short}</span>
            {tour.featured && <span className="rounded-full bg-sun px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-abyss">{t('Destacada', 'Featured')}</span>}
          </div>
          <h1 className="mt-4 max-w-4xl text-[clamp(1.9rem,5vw,3.4rem)] leading-[1.05]">{tour.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-abyss/75">{tour.shortDescription}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <p className="flex items-center gap-2 font-bold">
              <Tag className="h-4 w-4 text-ocean" aria-hidden="true" />
              {tour.price ? `${t('Desde', 'From')} ${formatPrice(tour.price)}${tour.price.note ? ` · ${tour.price.note}` : ''}` : t('Consulta disponibilidad y precio', 'Ask for availability and price')}
            </p>
            <button type="button" onClick={() => toggle(tour.slug)} aria-pressed={saved} className={cn('inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 font-bold transition', saved ? 'border-ocean bg-ocean text-white' : 'border-abyss/20 bg-white hover:bg-sand')}>
              {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />} {saved ? t('En mi selección', 'In my selection') : t('Agregar a mi selección', 'Add to my selection')}
            </button>
          </div>
          {tour.features.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={t('Incluye', 'Includes')}>
              {tour.features.map((f) => (
                <li key={f} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-abyss/80 ring-1 ring-abyss/10">{localFeature(f, lang)}</li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <div className="space-y-16 lg:col-span-7">
          <section aria-label={t('Fotografías de la experiencia', 'Photos of the experience')}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_40px_80px_-45px_rgba(59,34,8,.7)] sm:aspect-[16/10]">
              {current.kind === 'video' ? (
                <video key={current.url} src={current.url} className="h-full w-full bg-abyss object-cover" controls muted loop playsInline autoPlay />
              ) : (
                <>
                  <SmartImage image={current.image} width={1600} sizes="(min-width:1024px) 58vw, 100vw" className="h-full w-full" />
                  <button
                    type="button"
                    aria-label={t('Ver foto en pantalla completa', 'View photo full screen')}
                    onClick={(e) => {
                      trigger.current = e.currentTarget
                      setLightbox(Math.max(0, photoIdx.indexOf(Math.min(active, items.length - 1))))
                    }}
                    className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-sand/90 text-abyss backdrop-blur transition hover:scale-110 hover:bg-sun"
                  >
                    <Expand className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {items.map((it, i) => (
                <li key={i}>
                  <button type="button" aria-label={it.kind === 'video' ? t('Reproducir video', 'Play video') : `${t('Mostrar foto', 'Show photo')} ${i + 1}`} aria-current={i === active} onClick={() => setActive(i)} className={cn('relative block aspect-[4/3] w-full overflow-hidden rounded-2xl ring-2 ring-offset-2 ring-offset-sand transition hover:-translate-y-0.5', i === active ? 'ring-coral' : 'opacity-70 ring-transparent hover:opacity-100')}>
                    {it.kind === 'video' ? (
                      <>
                        <video src={it.url} muted playsInline preload="metadata" aria-hidden="true" className="h-full w-full object-cover" />
                        <span className="absolute inset-0 grid place-items-center bg-abyss/40 text-sand"><Play className="h-7 w-7 fill-current" aria-hidden="true" /></span>
                      </>
                    ) : (
                      <SmartImage image={it.image} width={500} sizes="200px" alt="" className="h-full w-full" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <Reveal>
            <h2 className="font-display text-4xl font-medium sm:text-5xl">{t('Sobre esta experiencia', 'About this experience')}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-abyss/80">
              {tour.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {tour.notes.length > 0 && (
              <div role="note" className="mt-6 flex gap-3 rounded-2xl border border-ocean/30 bg-ocean/5 p-5">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-coral" aria-hidden="true" />
                <ul className="space-y-1 font-semibold">
                  {tour.notes.map((n) => (
                    <li key={n}>{n.replace(/^(nota|note):?\s*/i, '')}</li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>

          <Reveal>
            <div className="grid gap-5 md:grid-cols-5">
              <div className="rounded-[24px] bg-sand p-7 text-abyss ring-1 ring-abyss/10 md:col-span-3">
                <h2 className="mb-5 flex items-center gap-2 font-display text-3xl font-medium">
                  <Backpack className="h-5 w-5 text-turq" aria-hidden="true" /> {t('Qué incluye', 'What is included')}
                </h2>
                <ul className="space-y-3">
                  {tour.includes.map((i) => (
                    <li key={i} className="flex gap-2.5 text-[0.93rem] leading-snug">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-turq" aria-hidden="true" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[24px] bg-white p-7 ring-1 ring-abyss/10 md:col-span-2">
                <h2 className="mb-5 flex items-center gap-2 font-display text-3xl font-medium">
                  <X className="h-5 w-5 text-coral" aria-hidden="true" /> {t('No incluye', 'Not included')}
                </h2>
                {tour.excludes.length ? (
                  <ul className="space-y-3">
                    {tour.excludes.map((i) => (
                      <li key={i} className="flex gap-2.5 text-[0.93rem] leading-snug">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-coral" aria-hidden="true" />
                        {i}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-abyss/70">{t('Cualquier servicio que no esté descrito en el plan.', 'Any service not described in the plan.')}</p>
                )}
              </div>
            </div>
          </Reveal>

          {(tour.meetingPoint || tour.transport) && (
            <Reveal>
              <h2 className="font-display text-4xl font-medium">{t('Logística', 'Logistics')}</h2>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                {tour.meetingPoint && (
                  <div className="flex gap-3 rounded-2xl bg-white p-5 ring-1 ring-abyss/10">
                    <MapPin className="h-5 w-5 shrink-0 text-coral" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-abyss/55">{t('Punto de encuentro', 'Meeting point')}</dt>
                      <dd className="mt-1 font-semibold">{tour.meetingPoint}</dd>
                    </div>
                  </div>
                )}
                {tour.transport && (
                  <div className="flex gap-3 rounded-2xl bg-white p-5 ring-1 ring-abyss/10">
                    <Bus className="h-5 w-5 shrink-0 text-coral" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-abyss/55">{t('Transporte', 'Transport')}</dt>
                      <dd className="mt-1 font-semibold">{tour.transport}</dd>
                    </div>
                  </div>
                )}
              </dl>
            </Reveal>
          )}

          <Reveal>
            <h2 className="flex items-center gap-3 font-display text-4xl font-medium sm:text-5xl">
              <Lightbulb className="h-7 w-7 text-coral" aria-hidden="true" /> {t('Recomendaciones', 'Recommendations')}
            </h2>
            <ul className="mt-6 space-y-3 text-abyss/80">
              {tour.recommendations.map((r) => (
                <li key={r} className="flex gap-3 border-b border-abyss/10 pb-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <aside className="lg:col-span-5" aria-label={t('Cotizar esta experiencia', 'Get a quote for this experience')}>
          <div className="lg:sticky lg:top-24" data-hide-cta>
            <QuoteForm tour={baseTour} />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-abyss/10 bg-sand py-20" aria-label={t('Otras experiencias', 'Other experiences')}>
          <div className="container-x">
            <h2 className="mb-10 font-display text-4xl font-medium sm:text-5xl">{t('Más en', 'More in')} {cat.label.toLowerCase()}</h2>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((x, i) => (
                <TourCard key={x.slug} tour={x} index={i} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox
            assets={lightPhotos}
            index={lightbox}
            onIndex={(i) => {
              setLightbox(i)
              setActive(photoIdx[i] ?? 0)
            }}
            onClose={() => {
              setLightbox(null)
              requestAnimationFrame(() => trigger.current?.focus())
            }}
          />
        )}
      </AnimatePresence>
    </article>
  )
}
