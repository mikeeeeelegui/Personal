import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { getImage, type ImageAsset, type ImageKey } from '../data/images'
import { cn } from '../utils/cn'
import { useBodyLock } from '../hooks/useBodyLock'
import { SmartImage } from './SmartImage'
import { Reveal, RevealLines } from './Reveal'
import { useLang } from '../i18n'
import { Doodle } from './Doodles'

/** Orden y tamaño de cada mosaico (grid asimétrico de 12 columnas). */
const tiles: { key: ImageKey; cls: string }[] = [
  { key: 'murallaVista', cls: 'col-span-2 row-span-2 md:col-span-7 md:row-span-2' },
  { key: 'rosarioPlaya', cls: 'col-span-1 md:col-span-5' },
  { key: 'torreReloj', cls: 'col-span-1 md:col-span-5' },
  { key: 'velero', cls: 'col-span-1 row-span-2 md:col-span-4 md:row-span-2' },
  { key: 'calles', cls: 'col-span-1 md:col-span-4' },
  { key: 'rosarioIsla', cls: 'col-span-2 md:col-span-4' },
  { key: 'santoDomingo', cls: 'col-span-1 md:col-span-3' },
  { key: 'barcos', cls: 'col-span-2 md:col-span-5' },
]

export function Lightbox({
  assets,
  index,
  onClose,
  onIndex,
}: {
  assets: ImageAsset[]
  index: number
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const img = assets[index]
  const total = assets.length
  const prev = useCallback(() => onIndex((index - 1 + total) % total), [index, total, onIndex])
  const next = useCallback(() => onIndex((index + 1) % total), [index, total, onIndex])

  useBodyLock(true)
  useEffect(() => {
    closeRef.current?.focus()
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab' && dialogRef.current) {
        // trampa de foco simple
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
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Galería de fotografías"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[70] flex flex-col bg-abyss/95 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 text-sand" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm font-bold tracking-wider" aria-live="polite">
          {index + 1} / {total}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar galería"
          className="grid h-12 w-12 place-items-center rounded-full border border-sand/30 transition hover:bg-sand/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={prev} aria-label="Foto anterior" className="absolute left-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-abyss/70 text-sand ring-1 ring-sand/25 transition hover:bg-sand hover:text-abyss sm:left-5">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative h-full max-h-[78vh] w-full max-w-6xl"
          >
            <SmartImage image={img} width={2000} sizes="100vw" priority className="h-full w-full rounded-2xl" imgClassName="!object-contain" />
          </motion.div>
        </AnimatePresence>
        <button type="button" onClick={next} aria-label="Foto siguiente" className="absolute right-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-abyss/70 text-sand ring-1 ring-sand/25 transition hover:bg-sand hover:text-abyss sm:right-5">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="px-5 py-5 text-center text-sand" onClick={(e) => e.stopPropagation()}>
        <p className="mx-auto max-w-2xl text-sm text-sand/85">{img.alt}</p>
        {img.credit && <p className="mt-1 text-xs text-sand/50">Foto: {img.credit}</p>}
      </div>
    </motion.div>
  )
}

export function Gallery() {
  const { t } = useLang()
  const [open, setOpen] = useState<number | null>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)
  const keys = tiles.map((t) => t.key)

  const close = useCallback(() => {
    setOpen(null)
    requestAnimationFrame(() => lastTrigger.current?.focus())
  }, [])

  return (
    <section id="galeria" className="relative overflow-hidden bg-abyss py-24 text-sand sm:py-32">
      <Doodle kind="fish" className="right-[4%] top-16 h-16 w-16" color="#40C9C2"  />
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-4 !text-turq">{t('Galería', 'Gallery')}</p>
            </Reveal>
            <RevealLines
              className="text-[clamp(2.29rem,4.8vw,4.16rem)] font-medium leading-[0.98] tracking-tight"
              lines={[t('Postales que', 'Postcards you'), <em key="e" className="font-normal text-coral">{t('todavía no tomas.', 'have yet to take.')}</em>]}
            />
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-sand/70">{t('Toca cualquier fotografía para verla en grande y recorrer la galería con las flechas.', 'Tap any photo to see it larger and browse the gallery with the arrows.')}</p>
          </Reveal>
        </div>

        <ul className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-12 md:gap-4 lg:auto-rows-[200px]">
          {tiles.map((tile, i) => (
            <motion.li
              key={tile.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={cn('group relative', tile.cls)}
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget
                  setOpen(i)
                }}
                aria-label={`${t('Ampliar foto', 'Enlarge photo')}: ${getImage(tile.key).alt}`}
                className="relative block h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl"
              >
                <SmartImage
                  image={getImage(tile.key)}
                  width={1200}
                  sizes="(min-width:768px) 50vw, 100vw"
                  alt=""
                  className="h-full w-full"
                  imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-abyss/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-sand text-abyss opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox assets={keys.map(getImage)} index={open} onClose={close} onIndex={setOpen} />}
      </AnimatePresence>
    </section>
  )
}
