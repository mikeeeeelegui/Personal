import type { CategoryId, Tour } from '../data/tours'
import { getImage, getTourMedia, type ImageAsset, type ImageKey } from '../data/images'

/** Banco de fotos de ejemplo por categoría (se reparten de forma estable entre los servicios). */
const pools: Record<CategoryId, ImageKey[]> = {
  excursiones: ['rosarioIsla', 'barcos', 'rosarioPlaya', 'velero', 'rosarioClub'],
  beachclubs: ['piscina', 'rosarioClub', 'rosarioPlaya', 'rosarioIsla', 'velero', 'barcos'],
  baru: ['rosarioPlaya', 'rosarioIsla', 'barcos', 'rosarioClub'],
  noche: ['velero', 'barcos', 'murallaVista', 'torreReloj', 'iglesiaReloj'],
  cultura: ['santoDomingo', 'calles', 'bandera', 'iglesiaReloj', 'torreReloj'],
  ciudades: ['barranquilla', 'santaMarta', 'santaMartaAtardecer'],
}

/**
 * Fotos concretas para un servicio: slug -> claves de la biblioteca.
 * Úsalo para elegir manualmente la foto de un servicio (o suelta un archivo en src/assets/tours).
 */
export const tourImageOverrides: Record<string, ImageKey[]> = {
  'tour-san-basilio-de-palenque': ['santoDomingo', 'calles', 'bandera'],
  'atardecer-en-el-catamaran-flamante': ['velero', 'murallaVista', 'barcos'],
}

function hash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

/** Fotos de un servicio por ranura: la foto propia (fotoN) reemplaza a la de ejemplo de esa posición. */
function slotPhotos(tour: Pick<Tour, 'slug' | 'title' | 'category'>) {
  const { slots } = getTourMedia(tour.slug, tour.title)
  const pool = pools[tour.category]
  const start = hash(tour.slug) % pool.length
  const keys = tourImageOverrides[tour.slug] ?? [0, 1, 2].map((i) => pool[(start + i) % pool.length])
  const total = Math.max(3, ...Object.keys(slots).map(Number))
  const out: { image: ImageAsset; own: boolean }[] = []
  for (let n = 1; n <= total; n++) {
    if (slots[n]) out.push({ image: slots[n], own: true })
    else if (n <= 3) out.push({ image: getImage(keys[n - 1]), own: false })
  }
  return out
}

export const tourImages = (tour: Pick<Tour, 'slug' | 'title' | 'category'>): ImageAsset[] => slotPhotos(tour).map((p) => p.image)

export const tourCover = (tour: Pick<Tour, 'slug' | 'title' | 'category'>) => tourImages(tour)[0]

/** Videos propios del servicio (src/assets/tours/<slug>/video1.mp4, ...). */
export const tourVideos = (tour: Pick<Tour, 'slug' | 'title'>) => getTourMedia(tour.slug, tour.title).videos

export type GalleryItem = { kind: 'image'; image: ImageAsset } | { kind: 'video'; url: string }

/**
 * Galería de la ficha: 3 fotos por defecto; cada fotoN propia reemplaza la de su posición y
 * cada video reemplaza la última foto por defecto que siga en la lista (si no queda ninguna, se agrega al final).
 */
export function tourGallery(tour: Pick<Tour, 'slug' | 'title' | 'category'>): GalleryItem[] {
  const items: (GalleryItem & { own?: boolean })[] = slotPhotos(tour).map((p) => ({ kind: 'image' as const, image: p.image, own: p.own }))
  for (const url of tourVideos(tour)) {
    let idx = -1
    items.forEach((it, i) => {
      if (it.kind === 'image' && !it.own) idx = i
    })
    if (idx >= 0) items[idx] = { kind: 'video', url }
    else items.push({ kind: 'video', url })
  }
  return items.map(({ own: _own, ...rest }) => rest as GalleryItem)
}
