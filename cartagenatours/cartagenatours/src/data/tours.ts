/**
 * ============================================================
 *  SERVICIOS Y TOURS
 *  El contenido de cada servicio (qué incluye / qué no incluye / notas) viene de
 *  src/data/catalog.ts, generado desde el catálogo oficial de la agencia.
 *
 *  AQUÍ puedes ajustar:
 *   - la categoría de cada servicio (categoryRules / categoryOverrides)
 *   - los servicios destacados (featuredSlugs)
 *   - precios (priceOverrides) -> solo cuando estén CONFIRMADOS
 *   - punto de encuentro / transporte (extraInfo)
 *  Las fotos se editan en src/data/images.ts o soltando archivos en src/assets/tours.
 * ============================================================
 */
import { catalog } from './catalog.ts'

export type CategoryId = 'excursiones' | 'beachclubs' | 'baru' | 'noche' | 'cultura' | 'ciudades'
export type FilterId = 'todos' | CategoryId
export type FeatureId =
  | 'openbar' | 'almuerzo' | 'cena' | 'snorkel' | 'plancton' | 'dj' | 'acuario' | 'bilingue' | 'terrestre' | 'adultos'

export interface CategoryMeta {
  id: CategoryId
  label: string
  short: string
  blurb: string
}

export const categories: CategoryMeta[] = [
  { id: 'excursiones', label: 'Islas', short: 'Islas', blurb: 'Rutas por varias islas: snorkel, paradas panorámicas y días completos por el Caribe.' },
  { id: 'beachclubs', label: 'Beach clubs', short: 'Beach clubs', blurb: 'Un día en un club de playa en las Islas del Rosario.' },
  { id: 'baru', label: 'Playa Blanca y Barú', short: 'Barú', blurb: 'Playa, manglares y aviario en la isla de Barú.' },
  { id: 'noche', label: 'Atardecer y noche', short: 'Atardecer y noche', blurb: 'Bahía de Cartagena al caer el sol: catamaranes, cenas y rumba.' },
  { id: 'cultura', label: 'Cultura y naturaleza', short: 'Cultura', blurb: 'Historia, tradiciones y paisajes cerca de Cartagena.' },
  { id: 'ciudades', label: 'Otras ciudades', short: 'Otras ciudades', blurb: 'Tours de día a Barranquilla y Santa Marta.' },
]

export const filters: { id: FilterId; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  ...categories.map((c) => ({ id: c.id, label: c.label })),
]

export const featureLabels: Record<FeatureId, string> = {
  openbar: 'Open bar',
  almuerzo: 'Almuerzo',
  cena: 'Cena',
  snorkel: 'Snorkel',
  plancton: 'Plancton luminoso',
  dj: 'DJ',
  acuario: 'Acuario / Oceanario',
  bilingue: 'Guía bilingüe',
  terrestre: 'Transporte terrestre',
  adultos: 'Solo adultos',
}

/** Filtros rápidos por característica (se pueden combinar). */
export const featureFilters: FeatureId[] = ['openbar', 'almuerzo', 'snorkel', 'plancton', 'dj', 'acuario', 'adultos']

export interface Price {
  /** Valor "desde" en COP. Solo definir si está CONFIRMADO. */
  from: number
  note?: string
}

export interface Tour {
  slug: string
  title: string
  category: CategoryId
  features: FeatureId[]
  featured: boolean
  shortDescription: string
  description: string[]
  includes: string[]
  excludes: string[]
  notes: string[]
  recommendations: string[]
  meetingPoint?: string
  transport?: string
  price?: Price
}

/* ------------------------------ Reglas de categoría ------------------------------ */
const test = (re: RegExp, s: string) => re.test(s.toLowerCase())

function categorize(slug: string, title: string): CategoryId {
  if (categoryOverrides[slug]) return categoryOverrides[slug]
  const t = title
  if (test(/barranquilla|santa marta/, t)) return 'ciudades'
  if (test(/atardecer|cena |noche blanca|rumba|plancton afrocorales/, t)) return 'noche'
  if (test(/palenque|totumo|city tour/, t)) return 'cultura'
  if (test(/playa blanca|playa tranquila|manglares|aviario \+ playa/, t)) return 'baru'
  if (test(/destinos|top 3|3 islas|family plan|explora full day|cholón forever/, t)) return 'excursiones'
  return 'beachclubs'
}

/** Excepciones manuales: slug -> categoría */
export const categoryOverrides: Record<string, CategoryId> = {}

/** Servicios destacados en la home (en este orden). */
export const featuredSlugs = [
  '5-destinos-todo-incluido',
  'bora-bora-vip',
  'atardecer-en-el-catamaran-flamante',
  'isla-del-encanto-gold',
  'tour-san-basilio-de-palenque',
  'plancton-afrocorales',
]

/** Precios confirmados: slug -> precio. (Vacío: se muestra "Consulta disponibilidad y precio") */
export const priceOverrides: Record<string, Price> = {}

/** Datos operativos confirmados: slug -> { meetingPoint, transport } */
export const extraInfo: Record<string, { meetingPoint?: string; transport?: string }> = {}

/* ----------------------------- Detección de características ----------------------------- */
const featureRules: [FeatureId, RegExp][] = [
  ['openbar', /open bar|barra libre|barra abierta|bar abierto/],
  ['almuerzo', /almuerzo/],
  ['cena', /\bcena\b/],
  ['snorkel', /snorkel/],
  ['plancton', /plancton/],
  ['dj', /\bdj\b/],
  ['acuario', /acuario|oceanario/],
  ['bilingue', /biling/],
  ['terrestre', /terrestre|bus clim|vans/],
]

function detectFeatures(includes: string[], notes: string[]): FeatureId[] {
  const text = includes.join(' | ').toLowerCase()
  const out = featureRules.filter(([, re]) => re.test(text)).map(([id]) => id)
  if (notes.some((n) => /menores de (edad|18)/i.test(n))) out.push('adultos')
  return out
}

const categoryDescription: Record<CategoryId, string> = {
  excursiones: 'Una ruta por varias islas y paradas del Caribe colombiano saliendo desde Cartagena.',
  beachclubs: 'Un día de playa en un club de las Islas del Rosario, con todo lo que necesitas para desconectar.',
  baru: 'Un plan en la isla de Barú: playa, naturaleza y sabor local.',
  noche: 'Una salida para ver la bahía de Cartagena al atardecer o de noche, con ambiente y buena compañía.',
  cultura: 'Una experiencia para conocer la historia, las tradiciones y los paisajes que rodean a Cartagena.',
  ciudades: 'Un tour de día para conocer otras ciudades de la costa Caribe colombiana.',
}

const generalTips = [
  'Lleva protector solar, gorra y ropa ligera: el clima en la costa es cálido.',
  'Ten a la mano tu documento de identidad.',
  'Escríbenos con tiempo para revisar disponibilidad en tu fecha.',
]

const seaTips = ['Lleva traje de baño, toalla y calzado cómodo.', 'Si te mareas fácilmente en el mar, avísanos al cotizar.']

function lower1(s: string) {
  return s.charAt(0).toLowerCase() + s.slice(1)
}

function shortDesc(cat: CategoryId, features: FeatureId[]) {
  const picks = (['almuerzo', 'cena', 'openbar', 'snorkel', 'plancton', 'dj', 'acuario', 'terrestre'] as FeatureId[])
    .filter((f) => features.includes(f))
    .slice(0, 3)
    .map((f) => lower1(featureLabels[f]))
  const base = categoryDescription[cat]
  if (!picks.length) return base
  const list = picks.length > 1 ? `${picks.slice(0, -1).join(', ')} y ${picks.at(-1)}` : picks[0]
  return `${base} Incluye ${list}.`
}

export const tours: Tour[] = catalog.map((e) => {
  const category = categorize(e.slug, e.title)
  const features = detectFeatures(e.includes, e.notes)
  const sea = category !== 'cultura' && category !== 'ciudades'
  return {
    slug: e.slug,
    title: e.title,
    category,
    features,
    featured: featuredSlugs.includes(e.slug),
    shortDescription: shortDesc(category, features),
    description: [
      categoryDescription[category],
      'Lo que incluye y lo que no incluye está tomado de nuestro catálogo de servicios. Escríbenos para confirmar disponibilidad, precio y condiciones en tu fecha.',
    ],
    includes: e.includes,
    excludes: e.excludes,
    notes: e.notes,
    recommendations: sea ? [...generalTips, ...seaTips] : generalTips,
    price: priceOverrides[e.slug],
    ...extraInfo[e.slug],
  }
})

export const getTour = (slug: string) => tours.find((t) => t.slug === slug)
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!
export const countByCategory = (id: CategoryId) => tours.filter((t) => t.category === id).length
export const featuredTours = () =>
  featuredSlugs.map((s) => getTour(s)).filter((t): t is Tour => Boolean(t))

export function formatPrice(p: Price) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(p.from)
}
