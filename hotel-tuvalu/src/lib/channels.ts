import { hotel } from '../config/hotel'

/** Enlaces y canales derivados del archivo central de datos. */

export const hasWhatsApp = () => /^\d{8,15}$/.test(hotel.contact.whatsapp)
export const hasPhone = () => hotel.contact.phoneDial.trim().length > 0
export const hasEmail = () => /.+@.+\..+/.test(hotel.contact.email)
export const hasEndpoint = () => /^https:\/\//.test(hotel.forms.contactEndpoint)
export const hasBookingEngine = () => /^https:\/\//.test(hotel.booking.engineUrl)

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${hotel.contact.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const phoneUrl = () => `tel:${hotel.contact.phoneDial.replace(/\s/g, '')}`

export const emailUrl = (subject?: string, body?: string) => {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const q = params.toString().replace(/\+/g, '%20')
  return `mailto:${hotel.contact.email}${q ? `?${q}` : ''}`
}

export const fullAddress = () =>
  `${hotel.address.street}, ${hotel.address.city}, ${hotel.address.region}, ${hotel.address.country}`

export const mapsDirectionsUrl = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${hotel.geo.lat},${hotel.geo.lng}`

export const mapsPlaceUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${hotel.geo.lat},${hotel.geo.lng}`

export const mapsSearchUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const mapsEmbedUrl = () =>
  `https://maps.google.com/maps?q=${hotel.geo.lat},${hotel.geo.lng}&z=16&hl=es&output=embed`

export const bookingEngineUrl = (checkin: string, checkout: string, guests: number) =>
  hotel.booking.engineUrl
    .replace('{checkin}', encodeURIComponent(checkin))
    .replace('{checkout}', encodeURIComponent(checkout))
    .replace('{guests}', String(guests))
