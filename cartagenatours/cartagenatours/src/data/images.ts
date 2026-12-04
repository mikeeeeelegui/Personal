/**
 * ============================================================
 *  FOTOGRAFÍAS
 *  Las fotos de ejemplo son de Unsplash (licencia Unsplash, uso libre).
 *  Cada una se identifica por su ID real de Unsplash.
 *
 *  PARA USAR FOTOS PROPIAS (recomendado en producción):
 *   1. Copia la imagen en  public/images/  (p. ej. public/images/rosario.jpg)
 *   2. En la entrada correspondiente agrega  local: 'rosario.jpg'
 *  Si una imagen no carga, el sitio muestra un fondo de respaldo elegante.
 * ============================================================
 */

export interface ImageAsset {
  /** ID de la foto en Unsplash (la parte final de su URL). */
  unsplashId?: string
  /** Archivo local dentro de public/images (tiene prioridad sobre Unsplash). */
  local?: string
  /** URL ya resuelta (foto soltada en src/assets). Prioridad máxima. */
  url?: string
  alt: string
  /** Autoría, mostrada en lightbox cuando existe. */
  credit?: string
  /** Punto focal (CSS object-position). */
  focus?: string
}

export const images = {
  hero: {
    unsplashId: '7GUoxMaq40c',
    alt: 'Vista aérea de las murallas y la Ciudad Amurallada de Cartagena de Indias',
    credit: 'Unsplash',
    focus: '50% 45%',
  },
  rosarioIsla: {
    unsplashId: 'CIKB91GrL1Y',
    alt: 'Isla pequeña rodeada de mar turquesa en el Caribe colombiano, cerca de Cartagena',
    credit: 'Unsplash',
  },
  rosarioPlaya: {
    unsplashId: 'gazamFA49Sw',
    alt: 'Playa de arena clara y mar turquesa en las Islas del Rosario',
    credit: 'Alejandro Giraldo Ortega · Unsplash',
  },
  rosarioClub: {
    unsplashId: 'XfSRksKXJS0',
    alt: 'Sombrilla blanca frente al mar en las Islas del Rosario',
    credit: 'Unsplash',
  },
  murallaVista: {
    unsplashId: 'E3ns5kt286I',
    alt: 'Vista de la ciudad de Cartagena desde lo alto de la muralla',
    credit: 'Felipe Prieto · Unsplash',
  },
  calles: {
    unsplashId: 'lwev7fLtq_8',
    alt: 'Personas caminando por una calle colorida de Cartagena de Indias',
    credit: 'Ricardo Gomez Angel · Unsplash',
  },
  santoDomingo: {
    unsplashId: 'bB51b45Aa7Q',
    alt: 'Mujer caminando junto a un muro colonial cerca del Claustro de Santo Domingo, Cartagena',
    credit: 'Maarten van den Heuvel · Unsplash',
  },
  torreReloj: {
    unsplashId: 'qY7iM2T3IEk',
    alt: 'Edificio colonial con reloj en Cartagena bajo un cielo azul',
    credit: 'Lali Angulo · Unsplash',
  },
  bandera: {
    unsplashId: 'oEECT_iZSX0',
    alt: 'Bandera de Colombia ondeando sobre las murallas del Castillo de San Felipe de Barajas, Cartagena',
    credit: 'Alan de la Cruz · Unsplash',
  },
  velero: {
    unsplashId: 'FJDtECQstcQ',
    alt: 'Velero blanco navegando en el mar frente a Cartagena',
    credit: 'Juan Carlos Gnecco Pedraza · Unsplash',
  },
  barcos: {
    unsplashId: 'BWCj5wo60ZQ',
    alt: 'Embarcaciones blancas y marrones en el mar Caribe frente a Cartagena',
    credit: 'Juan Carlos Gnecco Pedraza · Unsplash',
  },
  piscina: {
    unsplashId: 'Z8CLKxqIM94',
    alt: 'Gran piscina rodeada de palmeras frente al mar Caribe al atardecer',
    credit: 'Alejandro Gonzalez · Unsplash',
  },
  iglesiaReloj: {
    unsplashId: 'XpDunfQ84OI',
    alt: 'Iglesia y torre del reloj en el centro histórico de Cartagena',
    credit: 'Daniel Alfonso Leon · Unsplash',
  },
  santaMarta: {
    unsplashId: 'APf1iYbyLXA',
    alt: 'Bahía de Taganga rodeada de colinas verdes, cerca de Santa Marta',
    credit: 'Chema Photo · Unsplash',
  },
  santaMartaAtardecer: {
    unsplashId: 'OTPKmeh5g90',
    alt: 'Playa de Santa Marta con un cielo de atardecer colorido',
    credit: 'Lucas Verbeke · Unsplash',
  },
  barranquilla: {
    unsplashId: 'aPc-XVNp2RU',
    alt: 'Calle del barrio Abajo, en el centro histórico de Barranquilla',
    credit: 'Unsplash',
  },
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images

/**
 * MEDIOS EDITABLES (sin tocar código) — ver src/assets/tours/LEEME.txt
 *  - src/assets/tours/<slug-del-tour>/foto1.png, foto2.jpg, ...  -> fotos de ese tour (foto1 = portada)
 *  - src/assets/tours/<slug-del-tour>/video1.mp4                -> video de ese tour
 *  - src/assets/photos/<clave>.jpg  -> reemplaza una foto de la biblioteca (hero.jpg, velero.png, ...)
 *  - src/assets/photos/hero.mp4     -> video de fondo de la portada
 *  - src/assets/photos/hero2.jpg ... hero6.jpg -> más fotos para el carrusel de la portada
 */
const droppedPhotos = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const droppedHeroVideos = import.meta.glob('../assets/photos/*.{mp4,webm,MP4,WEBM}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const droppedTourFolders = import.meta.glob('../assets/tours/*/*.{jpg,jpeg,png,webp,avif,gif,mp4,webm,mov,JPG,JPEG,PNG,WEBP,AVIF,GIF,MP4,WEBM,MOV}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const droppedTourFlat = import.meta.glob('../assets/tours/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

const nameOf = (path: string) => path.split('/').pop()!.replace(/\.[^.]+$/, '')
const byName = (m: Record<string, string>) => Object.fromEntries(Object.entries(m).map(([p, u]) => [nameOf(p), u]))
const photoFiles = byName(droppedPhotos)
const flatTourFiles = byName(droppedTourFlat)

const VIDEO_EXT = /\.(mp4|webm|mov)$/i
const stripExt = (n: string) => n.replace(/\.[^.]+$/, '')
const trailingNumber = (n: string) => Number(stripExt(n).match(/(\d+)\s*$/)?.[1] ?? 0)
const sortFiles = (a: [string, string], b: [string, string]) =>
  trailingNumber(a[0]) - trailingNumber(b[0]) || a[0].localeCompare(b[0], 'es', { numeric: true })

/** slug (minúsculas) -> archivos de su carpeta, separados en fotos y videos. */
const tourFolders: Record<string, { photos: [string, string][]; videos: [string, string][] }> = {}
for (const [path, url] of Object.entries(droppedTourFolders)) {
  const parts = path.split('/')
  const slug = parts[parts.length - 2].toLowerCase()
  const file = parts[parts.length - 1]
  const entry = (tourFolders[slug] ??= { photos: [], videos: [] })
  ;(VIDEO_EXT.test(file) ? entry.videos : entry.photos).push([file, url])
}
for (const e of Object.values(tourFolders)) {
  e.photos.sort(sortFiles)
  e.videos.sort(sortFiles)
}

/** Imagen de la biblioteca ya resuelta (con foto soltada, si existe). */
export function getImage(key: ImageKey): ImageAsset {
  const base: ImageAsset = images[key]
  const url = photoFiles[key]
  return url ? { ...base, url } : base
}

/**
 * Fotos y videos propios de un servicio (carpeta src/assets/tours/<slug>/).
 *  - foto1.png reemplaza la foto 1 por defecto, foto2 la 2, etc. (foto4, foto5… se agregan al final).
 *  - video1.mp4, video2.mp4 … (cada video ocupa el lugar de una foto por defecto, ver tourGallery).
 * Devuelve las fotos propias por número de ranura (1, 2, 3…).
 */
export function getTourMedia(slug: string, title: string): { slots: Record<number, ImageAsset>; videos: string[] } {
  const folder = tourFolders[slug.toLowerCase()]
  const slots: Record<number, ImageAsset> = {}
  const put = (n: number, url: string) => {
    if (!slots[n]) slots[n] = { url, alt: n === 1 ? `Fotografía de ${title}` : `${title}: foto ${n}` }
  }
  // fotoN -> ranura N; si un archivo no trae número, ocupa la primera ranura libre
  const unnumbered: string[] = []
  for (const [file, url] of folder?.photos ?? []) {
    const n = trailingNumber(file)
    if (n > 0) put(n, url)
    else unnumbered.push(url)
  }
  for (const url of unnumbered) {
    let n = 1
    while (slots[n]) n++
    put(n, url)
  }
  // compatibilidad: src/assets/tours/<slug>.jpg, <slug>-2.jpg, <slug>-3.jpg
  ;[slug, `${slug}-2`, `${slug}-3`].forEach((name, i) => {
    if (flatTourFiles[name]) put(i + 1, flatTourFiles[name])
  })
  return { slots, videos: folder?.videos.map(([, u]) => u) ?? [] }
}

/** Compatibilidad con código anterior. */
export const getTourFiles = (slug: string, title: string) => Object.values(getTourMedia(slug, title).slots)

/** Portada: video de fondo (hero.mp4) y fotos del carrusel (hero, hero2..hero6). */
export function getHeroMedia(): { video?: string; slides: ImageAsset[] } {
  const video = Object.entries(droppedHeroVideos).map(([p, u]) => [nameOf(p).toLowerCase(), u] as const).find(([n]) => n.startsWith('hero'))?.[1]
  const extra = [2, 3, 4, 5, 6].filter((n) => photoFiles[`hero${n}`]).map((n) => ({ url: photoFiles[`hero${n}`], alt: 'Paisaje del Caribe colombiano' }))
  const defaults = (['rosarioPlaya', 'murallaVista', 'velero'] as ImageKey[]).map(getImage)
  return { video, slides: [getImage('hero'), ...(extra.length ? extra : defaults)] }
}

const UNSPLASH_WIDTHS = [480, 800, 1200, 1800, 2400]
const unsplashUrl = (id: string, w: number) => `https://unsplash.com/photos/${id}/download?w=${w}`

/** URL de una imagen al ancho pedido. */
export function imageSrc(asset: ImageAsset, w = 1200): string {
  if (asset.url) return asset.url
  if (asset.local) return `${import.meta.env.BASE_URL}images/${asset.local}`
  if (asset.unsplashId) return unsplashUrl(asset.unsplashId, w)
  return ''
}

/** srcset responsive (solo imágenes remotas). */
export function imageSrcSet(asset: ImageAsset): string | undefined {
  if (asset.url || asset.local || !asset.unsplashId) return undefined
  return UNSPLASH_WIDTHS.map((w) => `${unsplashUrl(asset.unsplashId!, w)} ${w}w`).join(', ')
}
