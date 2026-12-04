import { site } from '../config/site'
import type { Lang } from '../i18n'

export interface QuoteData {
  tourTitles: string[]
  /** yyyy-mm-dd (valor de <input type="date">) */
  date: string
  adults: number
  children: number
  comments?: string
}

const NUMBER_OK = /^\d{8,15}$/

/** true cuando WHATSAPP_NUMBER ya fue reemplazado por un número válido. */
export const isWhatsAppConfigured = () => NUMBER_OK.test(site.whatsapp.number)

/**
 * Construye el enlace https://wa.me/<numero>?text=<mensaje codificado>.
 * Si el número aún es el placeholder, abre WhatsApp sin destinatario para que el flujo
 * siga siendo demostrable (el usuario elige el contacto).
 */
export function buildWhatsAppUrl(message: string) {
  const text = encodeURIComponent(message)
  return isWhatsAppConfigured()
    ? `https://wa.me/${site.whatsapp.number}?text=${text}`
    : `https://wa.me/?text=${text}`
}

/** "2026-12-15" -> "15 de diciembre de 2026" (sin desfases de zona horaria). */
export function formatDateEs(iso: string, lang: Lang = 'es') {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  const date = new Date(y, m - 1, d)
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : lang === 'fr' ? 'fr-FR' : 'es-CO', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)
}

const M = {
  es: { hi: 'Hola, estoy interesado en cotizar una experiencia en Cartagena.', tours: 'Tours de interés:', date: 'Fecha', adults: 'Adultos', children: 'Niños', comments: 'Comentarios', ask: 'Me gustaría conocer disponibilidad, precio e información adicional.', thanks: 'Gracias.' },
  en: { hi: 'Hi, I am interested in getting a quote for an experience in Cartagena.', tours: 'Tours of interest:', date: 'Date', adults: 'Adults', children: 'Children', comments: 'Comments', ask: 'I would like to know availability, price and additional information.', thanks: 'Thank you.' },
  fr: { hi: 'Bonjour, je souhaite obtenir un devis pour une expérience à Carthagène.', tours: 'Tours qui m’intéressent :', date: 'Date', adults: 'Adultes', children: 'Enfants', comments: 'Commentaires', ask: 'J’aimerais connaître la disponibilité, le prix et des informations complémentaires.', thanks: 'Merci.' },
} as const

export function buildQuoteMessage(q: QuoteData, lang: Lang = 'es') {
  const m = M[lang]
  const lines = [
    m.hi,
    '',
    ...(q.tourTitles.length > 1 ? [m.tours, ...q.tourTitles.map((t) => `- ${t}`)] : [`Tour: ${q.tourTitles[0]}`]),
    `${m.date}: ${formatDateEs(q.date, lang)}`,
    `${m.adults}: ${q.adults}`,
    `${m.children}: ${q.children}`,
  ]
  if (q.comments?.trim()) lines.push(`${m.comments}: ${q.comments.trim()}`)
  lines.push('', m.ask, '', m.thanks)
  return lines.join('\n')
}

/** Mensaje rápido desde una tarjeta (sin fecha ni personas). */
export function buildTourInterestMessage(tourTitle: string, lang: Lang = 'es') {
  const m = M[lang]
  return [m.hi, '', `Tour: ${tourTitle}`, '', m.ask, '', m.thanks].join('\n')
}

export const defaultWhatsAppUrl = (lang: Lang = 'es') =>
  buildWhatsAppUrl(defaultMessage(lang))

export const defaultMessage = (lang: Lang = 'es') => (lang === 'en' ? site.whatsapp.defaultMessageEn : lang === 'fr' ? site.whatsapp.defaultMessageFr : site.whatsapp.defaultMessage)
