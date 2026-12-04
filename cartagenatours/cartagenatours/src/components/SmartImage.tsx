import { useEffect, useRef, useState } from 'react'
import { imageSrc, imageSrcSet, type ImageAsset } from '../data/images'
import { cn } from '../utils/cn'

interface Props {
  image: ImageAsset
  /** Ancho (px) de la versión principal solicitada. */
  width?: number
  sizes?: string
  priority?: boolean
  className?: string
  imgClassName?: string
  /** Sobrescribe el alt de la imagen. Usa "" para decorativas. */
  alt?: string
}

/** Fondo de respaldo (olas + degradado de marca) mientras carga o si la foto falla. */
function FallbackArt() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#0A2F57] via-[#0B6BC9] to-[#27B5D6]">
      <div className="absolute -right-1/4 -top-1/3 h-[90%] w-[90%] rounded-full bg-white/50 blur-3xl" />
      <svg className="absolute inset-x-0 bottom-0 w-full text-white/40" viewBox="0 0 400 120" preserveAspectRatio="none">
        <path d="M0 70c40-20 60 20 100 0s60-20 100 0 60 20 100 0 60-20 100 0v50H0z" fill="currentColor" opacity=".5" />
        <path d="M0 90c40-18 60 14 100 0s60-18 100 0 60 18 100 0 60-18 100 0v30H0z" fill="currentColor" />
      </svg>
    </div>
  )
}

export function SmartImage({ image, width = 1200, sizes = '100vw', priority, className, imgClassName, alt }: Props) {
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading')
  const ref = useRef<HTMLImageElement>(null)
  const label = alt ?? image.alt

  useEffect(() => {
    setStatus('loading')
    const el = ref.current
    if (el?.complete) setStatus(el.naturalWidth > 0 ? 'ok' : 'error')
  }, [image.unsplashId, image.local])

  return (
    <div
      className={cn('relative overflow-hidden bg-ocean', className)}
      {...(status === 'error' && label ? { role: 'img', 'aria-label': label } : {})}
    >
      {status !== 'ok' && <FallbackArt />}
      {status !== 'error' && (
        <img
          ref={ref}
          src={imageSrc(image, width)}
          srcSet={imageSrcSet(image)}
          sizes={sizes}
          alt={label}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setStatus('ok')}
          onError={() => setStatus('error')}
          style={image.focus ? { objectPosition: image.focus } : undefined}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-700',
            status === 'ok' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      )}
    </div>
  )
}
