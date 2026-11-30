import { Camera } from 'lucide-react'
import type { Photo as PhotoData } from '../../config/hotel'
import { hotel } from '../../config/hotel'

type Props = {
  photo: PhotoData
  className?: string
  /** Atributo `sizes` para imágenes responsivas. */
  sizes?: string
  /** Imagen principal de la página (carga prioritaria). */
  priority?: boolean
  /** Tono del espacio reservado. */
  tone?: 'sand' | 'forest' | 'ivory'
  /** Mostrar el texto del espacio reservado. */
  showBrief?: boolean
  /** Ubicación del texto del espacio reservado. */
  briefPosition?: 'top' | 'bottom'
}

/**
 * Fotografía del sitio. Si la imagen aún no existe (`src` vacío), muestra un
 * espacio reservado claramente identificable con la descripción de la foto
 * que debe ir allí. Nunca se usa una foto genérica en su lugar.
 */
export function Photo({ photo, className = '', sizes = '100vw', priority = false, tone = 'sand', showBrief = true, briefPosition = 'bottom' }: Props) {
  if (photo.src) {
    return (
      <img
        src={photo.src}
        srcSet={photo.srcSmall ? `${photo.srcSmall} 800w, ${photo.src} 2000w` : undefined}
        sizes={photo.srcSmall ? sizes : undefined}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }

  const tones = {
    sand: 'bg-sand text-forest/70 [--hatch:rgba(35,61,53,.06)]',
    ivory: 'bg-[#efeadf] text-forest/70 [--hatch:rgba(35,61,53,.05)]',
    forest: 'bg-forest-soft text-ivory/75 [--hatch:rgba(248,246,240,.06)]',
  }

  return (
    <div
      role="img"
      aria-label={`Espacio reservado para fotografía: ${photo.brief}`}
      className={`relative flex h-full w-full ${briefPosition === 'top' ? 'items-start pt-[18%]' : 'items-end'} overflow-hidden ${tones[tone]} ${className}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, var(--hatch) 0 1px, transparent 1px 14px)',
      }}
      data-placeholder="true"
    >
      {hotel.showPhotoLabels && showBrief && (
        <div className="flex max-w-[22rem] items-start gap-2.5 p-4 text-[0.8125rem] leading-snug sm:p-5">
          <Camera aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.6} />
          <span>
            <span className="block font-semibold">Fotografía pendiente</span>
            <span className="opacity-80">{photo.brief}</span>
          </span>
        </div>
      )}
    </div>
  )
}
