import { nightsBetween, todayISO } from './dates'

export type Errors<T extends string> = Partial<Record<T, string>>

const isISODate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v)

export function validateStay(checkin: string, checkout: string, guests: number, maxGuests: number) {
  const errors: Errors<'checkin' | 'checkout' | 'guests'> = {}
  if (!checkin || !isISODate(checkin)) errors.checkin = 'Elige la fecha de llegada.'
  else if (checkin < todayISO()) errors.checkin = 'La llegada no puede ser una fecha pasada.'
  if (!checkout || !isISODate(checkout)) errors.checkout = 'Elige la fecha de salida.'
  else if (checkin && isISODate(checkin) && nightsBetween(checkin, checkout) < 1)
    errors.checkout = 'La salida debe ser posterior a la llegada.'
  if (!Number.isInteger(guests) || guests < 1) errors.guests = 'Indica al menos un huésped.'
  else if (guests > maxGuests) errors.guests = `Para más de ${maxGuests} huéspedes, escríbenos desde el formulario de contacto.`
  return errors
}

export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

/** Teléfono colombiano o internacional: 7 a 15 dígitos, admite +, espacios y guiones. */
export const isValidPhone = (v: string) => {
  const digits = v.replace(/[\s\-().]/g, '')
  return /^\+?\d{7,15}$/.test(digits)
}

/** Limpia texto libre: recorta, quita caracteres de control y limita longitud. */
export const clean = (v: string, max = 2000) =>
  // eslint-disable-next-line no-control-regex
  v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max)
