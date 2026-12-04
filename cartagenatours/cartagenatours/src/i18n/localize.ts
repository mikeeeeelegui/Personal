import { categories, featureLabels, filters, type CategoryId, type CategoryMeta, type FeatureId, type FilterId, type Tour } from '../data/tours.ts'
import { enText, enTitles } from '../data/catalog.en.ts'
import { frText, frTitles } from '../data/catalog.fr.ts'
import type { Lang } from './index.tsx'

const trFor = (lang: Lang) => (s: string) => (lang === 'fr' ? frText[s] : enText[s]) ?? s

export const categoriesEn: Record<CategoryId, { label: string; short: string; blurb: string }> = {
  excursiones: { label: 'Islands', short: 'Islands', blurb: 'Multi-island routes: snorkeling, scenic stops and full days around the Caribbean.' },
  beachclubs: { label: 'Beach clubs', short: 'Beach clubs', blurb: 'A day at a beach club in the Rosario Islands.' },
  baru: { label: 'Playa Blanca & Barú', short: 'Barú', blurb: 'Beach, mangroves and an aviary on Barú island.' },
  noche: { label: 'Sunset & nightlife', short: 'Sunset & night', blurb: 'Cartagena Bay as the sun goes down: catamarans, dinners and parties.' },
  cultura: { label: 'Culture & nature', short: 'Culture', blurb: 'History, traditions and landscapes near Cartagena.' },
  ciudades: { label: 'Other cities', short: 'Other cities', blurb: 'Day trips to Barranquilla and Santa Marta.' },
}

export const featureLabelsEn: Record<FeatureId, string> = {
  openbar: 'Open bar',
  almuerzo: 'Lunch',
  cena: 'Dinner',
  snorkel: 'Snorkeling',
  plancton: 'Glowing plankton',
  dj: 'DJ',
  acuario: 'Aquarium / Oceanarium',
  bilingue: 'Bilingual guide',
  terrestre: 'Ground transport',
  adultos: 'Adults only',
}

const categoryDescriptionEn: Record<CategoryId, string> = {
  excursiones: 'A route through several islands and stops of the Colombian Caribbean, departing from Cartagena.',
  beachclubs: 'A beach day at a Rosario Islands club, with everything you need to unwind.',
  baru: 'A plan on Barú island: beach, nature and local flavor.',
  noche: 'An outing to see Cartagena Bay at sunset or by night, with great vibes and good company.',
  cultura: 'An experience to discover the history, traditions and landscapes around Cartagena.',
  ciudades: 'A day trip to discover other cities on Colombia’s Caribbean coast.',
}


export const categoriesFr: Record<CategoryId, { label: string; short: string; blurb: string }> = {
  excursiones: { label: 'Îles', short: 'Îles', blurb: 'Itinéraires sur plusieurs îles : snorkeling, arrêts panoramiques et journées complètes dans les Caraïbes.' },
  beachclubs: { label: 'Beach clubs', short: 'Beach clubs', blurb: 'Une journée dans un beach club des îles du Rosario.' },
  baru: { label: 'Playa Blanca et Barú', short: 'Barú', blurb: 'Plage, mangroves et volière sur l’île de Barú.' },
  noche: { label: 'Coucher de soleil et nuit', short: 'Coucher de soleil', blurb: 'La baie de Carthagène au coucher du soleil : catamarans, dîners et fêtes.' },
  cultura: { label: 'Culture et nature', short: 'Culture', blurb: 'Histoire, traditions et paysages près de Carthagène.' },
  ciudades: { label: 'Autres villes', short: 'Autres villes', blurb: 'Excursions d’une journée à Barranquilla et Santa Marta.' },
}

export const featureLabelsFr: Record<FeatureId, string> = {
  openbar: 'Open bar',
  almuerzo: 'Déjeuner',
  cena: 'Dîner',
  snorkel: 'Snorkeling',
  plancton: 'Plancton lumineux',
  dj: 'DJ',
  acuario: 'Aquarium / Oceanarium',
  bilingue: 'Guide bilingue',
  terrestre: 'Transport terrestre',
  adultos: 'Adultes uniquement',
}

const categoryDescriptionFr: Record<CategoryId, string> = {
  excursiones: 'Un itinéraire à travers plusieurs îles et escales des Caraïbes colombiennes, au départ de Carthagène.',
  beachclubs: 'Une journée de plage dans un club des îles du Rosario, avec tout ce qu’il faut pour se détendre.',
  baru: 'Un plan sur l’île de Barú : plage, nature et saveurs locales.',
  noche: 'Une sortie pour voir la baie de Carthagène au coucher du soleil ou de nuit, avec une bonne ambiance et de bonne compagnie.',
  cultura: 'Une expérience pour découvrir l’histoire, les traditions et les paysages autour de Carthagène.',
  ciudades: 'Une excursion d’une journée pour découvrir d’autres villes de la côte caribéenne de la Colombie.',
}

const generalTipsFr = [
  'Apportez de la crème solaire, une casquette et des vêtements légers : la côte est chaude.',
  'Gardez votre pièce d’identité ou votre passeport à portée de main.',
  'Écrivez-nous tôt pour que nous vérifiions la disponibilité à votre date.',
]
const seaTipsFr = ['Apportez un maillot de bain, une serviette et des chaussures confortables.', 'Si vous avez facilement le mal de mer, dites-le-nous lors de votre demande de devis.']

const generalTipsEn = [
  'Bring sunscreen, a cap and light clothing: the coast is warm.',
  'Keep your ID or passport at hand.',
  'Write to us early so we can check availability for your date.',
]
const seaTipsEn = ['Bring a swimsuit, a towel and comfortable footwear.', 'If you get seasick easily, let us know when you request a quote.']

const featureOrder: FeatureId[] = ['almuerzo', 'cena', 'openbar', 'snorkel', 'plancton', 'dj', 'acuario', 'terrestre']

const cache: Record<'en' | 'fr', WeakMap<Tour, Tour>> = { en: new WeakMap(), fr: new WeakMap() }

/** Devuelve el tour con sus textos en el idioma pedido (español = el original). */
export function localizeTour(t: Tour, lang: Lang): Tour {
  if (lang === 'es') return t
  const key = lang === 'fr' ? 'fr' : 'en'
  const hit = cache[key].get(t)
  if (hit) return hit
  const fr = lang === 'fr'
  const tr = trFor(lang)
  const labels = fr ? featureLabelsFr : featureLabelsEn
  const picks = featureOrder.filter((f) => t.features.includes(f)).slice(0, 3).map((f) => labels[f].toLowerCase())
  const list = picks.length > 1 ? `${picks.slice(0, -1).join(', ')} ${fr ? 'et' : 'and'} ${picks.at(-1)}` : picks[0]
  const base = (fr ? categoryDescriptionFr : categoryDescriptionEn)[t.category]
  const sea = t.category !== 'cultura' && t.category !== 'ciudades'
  const general = fr ? generalTipsFr : generalTipsEn
  const out: Tour = {
    ...t,
    title: (fr ? frTitles : enTitles)[t.title] ?? t.title,
    shortDescription: picks.length ? `${base} ${fr ? 'Comprend' : 'Includes'} ${list}.` : base,
    description: [base, fr ? 'Ce qui est inclus et non inclus provient de notre catalogue de services. Écrivez-nous pour confirmer la disponibilité, le prix et les conditions à votre date.' : 'What is included and what is not comes from our service catalog. Write to us to confirm availability, price and conditions for your date.'],
    includes: t.includes.map(tr),
    excludes: t.excludes.map(tr),
    notes: t.notes.map(tr),
    recommendations: sea ? [...general, ...(fr ? seaTipsFr : seaTipsEn)] : general,
  }
  cache[key].set(t, out)
  return out
}

export const localCategory = (c: CategoryMeta, lang: Lang): CategoryMeta => (lang === 'es' ? c : { ...c, ...(lang === 'fr' ? categoriesFr : categoriesEn)[c.id] })
export const localCategories = (lang: Lang) => categories.map((c) => localCategory(c, lang))
export const localFeature = (f: FeatureId, lang: Lang) => (lang === 'es' ? featureLabels[f] : lang === 'fr' ? featureLabelsFr[f] : featureLabelsEn[f])
export const localFilters = (lang: Lang): { id: FilterId; label: string }[] =>
  lang === 'es' ? filters : filters.map((f) => ({ id: f.id, label: f.id === 'todos' ? (lang === 'fr' ? 'Tous' : 'All') : (lang === 'fr' ? categoriesFr : categoriesEn)[f.id as CategoryId].label }))
