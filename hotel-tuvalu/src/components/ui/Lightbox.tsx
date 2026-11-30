import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Photo as PhotoData } from '../../config/hotel'
import { Photo } from './Photo'

type Props = {
  photos: PhotoData[]
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
  label?: string
}

/** Visor ampliado: flechas, teclado (←, →, Esc), gestos táctiles y foco atrapado. */
export function Lightbox({ photos, index, onClose, onChange, label = 'Galería' }: Props) {
  const open = index !== null
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const [dir, setDir] = useState(0)

  const go = useCallback(
    (step: number) => {
      if (index === null) return
      setDir(step)
      onChange((index + step + photos.length) % photos.length)
    },
    [index, onChange, photos.length],
  )

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [open, go, onClose])

  const photo = index !== null ? photos[index] : null

  return createPortal(
    <AnimatePresence>
      {open && photo && (
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${label}: imagen ${index! + 1} de ${photos.length}`}
          className="fixed inset-0 z-[80] flex flex-col bg-forest-deep/[0.97] text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
            touchX.current = null
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
            <p className="text-sm tabular-nums text-ivory/70" aria-live="polite">
              {index! + 1} / {photos.length}
            </p>
            <button
              ref={closeRef}
              onClick={onClose}
              className="grid size-11 place-items-center rounded-full border border-ivory/20 transition hover:bg-ivory hover:text-forest"
              aria-label="Cerrar visor"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence mode="wait" initial={false}>
              <m.figure
                key={index}
                className="flex h-full max-h-[78vh] w-full max-w-6xl flex-col"
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={`min-h-0 flex-1 overflow-hidden rounded-[var(--radius-photo)] ${photo.src ? 'flex items-center justify-center' : ''}`}>
                  {photo.src ? (
                    <img src={photo.src} alt={photo.alt} className="max-h-full max-w-full rounded-[var(--radius-photo)] object-contain" />
                  ) : (
                    <Photo photo={photo} tone="forest" />
                  )}
                </div>
                <figcaption className="mt-3 text-center text-sm text-ivory/75">
                  {photo.alt}
                  {photo.credit && <span className="ml-2 text-ivory/50">· {photo.credit}</span>}
                </figcaption>
              </m.figure>
            </AnimatePresence>

            {photos.length > 1 && (
              <>
                <button
                  onClick={() => go(-1)}
                  className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-forest/70 backdrop-blur transition hover:bg-ivory hover:text-forest sm:left-5"
                  aria-label="Imagen anterior"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  onClick={() => go(1)}
                  className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-forest/70 backdrop-blur transition hover:bg-ivory hover:text-forest sm:right-5"
                  aria-label="Imagen siguiente"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
