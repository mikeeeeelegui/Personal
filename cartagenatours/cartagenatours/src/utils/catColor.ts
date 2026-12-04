import type { CategoryId } from '../data/tours'

/** Un color de la paleta por categoría (para chips, etiquetas y mosaicos). */
export const catColor: Record<CategoryId, { bg: string; fg: string }> = {
  excursiones: { bg: '#0B6BC9', fg: '#FFFFFF' }, // azul del logo
  beachclubs: { bg: '#F9A800', fg: '#3B2208' }, // dorado del logo
  baru: { bg: '#0E9F8E', fg: '#FFFFFF' }, // verde agua
  noche: { bg: '#4B3FA3', fg: '#FFFFFF' }, // índigo (atardecer)
  cultura: { bg: '#6B3F08', fg: '#FFFFFF' }, // marrón del logo
  ciudades: { bg: '#2F8F4E', fg: '#FFFFFF' }, // verde
}
