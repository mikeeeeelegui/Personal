import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { featureFilters, filters, tours, type FeatureId, type FilterId } from '../data/tours'
import { cn } from '../utils/cn'
import { catColor } from '../utils/catColor'
import type { CategoryId } from '../data/tours'
import { TourCard } from './TourCard'
import { useLang } from '../i18n'
import { localizeTour, localFeature, localFilters } from '../i18n/localize.ts'

const PAGE = 12
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

const haystack = new Map(
  tours.map((t) => {
    const en = localizeTour(t, 'en')
    const fr = localizeTour(t, 'fr')
    return [t.slug, norm([t.title, ...t.includes, ...t.notes, en.title, ...en.includes, ...en.notes, fr.title, ...fr.includes, ...fr.notes].join(' '))]
  }),
)

export function TourGrid() {
  const { lang, t } = useLang()
  const filterList = localFilters(lang)
  const [params] = useSearchParams()
  const initial = (params.get('c') as FilterId) || 'todos'
  const [active, setActive] = useState<FilterId>(filters.some((f) => f.id === initial) ? initial : 'todos')
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [feats, setFeats] = useState<FeatureId[]>([])
  const [limit, setLimit] = useState(PAGE)
  const [showF, setShowF] = useState(false)

  // Si llegan desde otra parte del sitio con ?c=... / ?q=..., aplicarlo.
  const pc = params.get('c')
  const pq = params.get('q')
  useEffect(() => {
    if (pc && filters.some((f) => f.id === pc)) setActive(pc as FilterId)
    if (pq !== null) setQuery(pq)
    setLimit(PAGE)
  }, [pc, pq])

  const counts = useMemo(() => {
    const c = {} as Record<FilterId, number>
    for (const f of filters) c[f.id] = f.id === 'todos' ? tours.length : tours.filter((t) => t.category === f.id).length
    return c
  }, [])

  const visible = useMemo(() => {
    const q = norm(query.trim())
    return tours.filter(
      (t) =>
        (active === 'todos' || t.category === active) &&
        feats.every((f) => t.features.includes(f)) &&
        (!q || q.split(/\s+/).every((w) => haystack.get(t.slug)!.includes(w))),
    )
  }, [active, feats, query])

  const shown = visible.slice(0, limit)
  const dirty = active !== 'todos' || feats.length > 0 || query.trim() !== ''
  const reset = () => {
    setActive('todos')
    setFeats([])
    setQuery('')
    setLimit(PAGE)
  }

  return (
    <section id="experiencias" className="bg-white pb-20 pt-12 sm:pt-16">
      <div className="container-x mb-6">
        <p className="eyebrow mb-2 flex items-center gap-2"><span aria-hidden="true" className="h-1 w-8 rounded-full bg-turq" />{t('Nuestras experiencias', 'Our experiences')}</p>
        <h2 className="text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.05]">{t('Elige tu próximo ', 'Choose your next ')}<em>{t('plan en el Caribe', 'Caribbean plan')}</em></h2>
      </div>
      {/* Buscador y categorías siempre a la vista */}
      <div className="sticky top-[64px] z-30 sm:top-[72px] border-b border-abyss/10 bg-white/95 backdrop-blur">
        <div className="container-x py-3">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
            <label htmlFor="buscar" className="sr-only">{t('Buscar experiencias', 'Search experiences')}</label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ocean" aria-hidden="true" />
            <input
              id="buscar"
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setLimit(PAGE) }}
              placeholder={t('Busca: Rosario, Barú, atardecer…', 'Search: Rosario, Barú, sunset…')}
              className="h-12 w-full rounded-xl border border-abyss/15 bg-sand/60 pl-12 pr-12 text-base text-abyss outline-none transition placeholder:text-abyss/45 focus:border-ocean focus:bg-white focus:ring-2 focus:ring-turq/40"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label={t('Borrar búsqueda', 'Clear search')} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-abyss/60 hover:bg-sand">
                <X className="h-4 w-4" />
              </button>
            )}
          </form>
          <div className="mt-3 flex items-center gap-2">
            <div role="group" aria-label={t('Filtrar por categoría', 'Filter by category')} className="-mr-4 flex flex-1 gap-2 overflow-x-auto pb-1 pr-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {filterList.map((f) => {
                const on = f.id === active
                const col = f.id === 'todos' ? { bg: '#0A2F57', fg: '#FFFFFF' } : catColor[f.id as CategoryId]
                return (
                  <button key={f.id} type="button" aria-pressed={on} onClick={() => { setActive(f.id); setLimit(PAGE) }} style={on ? { backgroundColor: col.bg, borderColor: col.bg, color: col.fg } : { borderColor: `${col.bg}55` }} className={cn('inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border-2 px-4 text-sm font-bold transition', !on && 'bg-white text-abyss hover:bg-sand')}>
                    {!on && <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: col.bg }} />}
                    {f.label}
                    <span className={cn('text-[0.7rem] font-semibold', on ? 'opacity-80' : 'text-abyss/50')}>{counts[f.id]}</span>
                  </button>
                )
              })}
            </div>
            <button type="button" onClick={() => setShowF((v) => !v)} aria-expanded={showF} className={cn('inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-bold transition', feats.length || showF ? 'border-ocean text-ocean' : 'border-abyss/15 text-abyss')}>
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t('Filtros', 'Filters')}</span>
              {feats.length > 0 && <span className="grid h-5 w-5 place-items-center rounded-full bg-ocean text-[0.68rem] text-white">{feats.length}</span>}
            </button>
          </div>
          {showF && (
            <div role="group" aria-label={t('Filtrar por lo que incluye', 'Filter by what is included')} className="mt-3 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-bold uppercase tracking-wider text-abyss/55">{t('Incluye', 'Includes')}</span>
              {featureFilters.map((f) => {
                const on = feats.includes(f)
                return (
                  <button key={f} type="button" aria-pressed={on} onClick={() => { setFeats((s) => (on ? s.filter((x) => x !== f) : [...s, f])); setLimit(PAGE) }} className={cn('inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 text-[0.8rem] font-bold transition', on ? 'border-ocean bg-ocean/10 text-ocean' : 'border-abyss/15 text-abyss/80 hover:border-abyss/50')}>
                    {on && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    {localFeature(f, lang)}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <div className="container-x">
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-abyss/65" role="status" aria-live="polite">
            {visible.length === 0 ? t('Sin resultados', 'No results') : t(`${visible.length} experiencias`, `${visible.length} experiences`, `${visible.length} expériences`)}
          </p>
          {dirty && (
            <button type="button" onClick={reset} className="text-sm font-bold text-ocean underline underline-offset-4">{t('Limpiar filtros', 'Clear filters')}</button>
          )}
        </div>

        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((x, i) => (
            <TourCard key={x.slug} tour={x} index={i} />
          ))}
        </ul>

        {visible.length > limit && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn-ghost-dark">
              {t('Mostrar más', 'Show more')} ({visible.length - limit})
            </button>
          </div>
        )}

        {visible.length === 0 && (
          <div className="mt-6 grid place-items-center rounded-2xl border border-dashed border-abyss/25 px-6 py-16 text-center">
            <SearchX className="mb-3 h-9 w-9 text-ocean" aria-hidden="true" />
            <p className="font-display text-2xl">{t('No encontramos ese plan', 'We could not find that plan')}</p>
            <p className="mt-2 max-w-sm text-abyss/65">{t('Prueba con otra palabra o quita algún filtro. También puedes contarnos qué buscas y te ayudamos.', 'Try another word or remove a filter. You can also tell us what you are looking for and we will help.')}</p>
            <button type="button" onClick={reset} className="btn-ghost-dark mt-5">{t('Ver todas las experiencias', 'See all experiences')}</button>
          </div>
        )}
      </div>
    </section>
  )
}
