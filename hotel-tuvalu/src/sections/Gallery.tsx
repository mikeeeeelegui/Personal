import { AnimatePresence, m } from 'framer-motion'
import { useMemo, useState } from 'react'
import { hotel, type GalleryCategory } from '../config/hotel'
import { Lightbox } from '../components/ui/Lightbox'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppButton, waMsg } from '../components/ui/WhatsAppButton'
import { GalleryButton } from './Rooms'

const categories: ('Todas' | GalleryCategory)[] = ['Todas', 'Fachada', 'Recepción y zonas comunes', 'Habitaciones', 'Restaurante', 'Instalaciones']

/** Mosaico: cada proporción ocupa un número distinto de celdas. */
const spanClass = { landscape: 'col-span-2 lg:col-span-2', portrait: 'row-span-2', square: '', wide: 'col-span-2 row-span-2 lg:col-span-2' }

export function Gallery() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('Todas')
  const [index, setIndex] = useState<number | null>(null)
  const items = useMemo(() => (filter === 'Todas' ? hotel.gallery : hotel.gallery.filter((g) => g.category === filter)), [filter])

  return (
    <section id="galeria" aria-labelledby="galeria-title" className="bg-white py-24 sm:py-32">
      <div className="container-hotel">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 id="galeria-title" className="max-w-2xl text-[2.35rem] text-forest sm:text-5xl lg:text-[3.6rem]">
            Recorre el hotel antes de llegar.
          </h2>
          <div role="group" aria-label="Filtrar galería por categoría" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:justify-end lg:px-0">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`shrink-0 rounded-full px-4 py-2 text-[0.8125rem] font-semibold transition-colors duration-300 ${
                  filter === c ? 'bg-forest text-ivory' : 'bg-ivory text-forest hover:bg-sand'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          <m.ul
            key={filter}
            className="mt-12 grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 lg:auto-rows-[13.5rem] lg:grid-cols-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {items.map((p, i) => (
              <li key={p.alt + i} className={spanClass[p.ratio ?? 'landscape']}>
                <GalleryButton photo={p} onOpen={() => setIndex(i)} />
              </li>
            ))}
          </m.ul>
        </AnimatePresence>

        <Reveal className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-forest/15 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-[48ch] text-stone-deep">¿Te gustó lo que viste? Pregúntanos por disponibilidad para tus fechas.</p>
          <WhatsAppButton message={waMsg.general} />
        </Reveal>
      </div>

      <Lightbox label="Galería del hotel" photos={items} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </section>
  )
}
