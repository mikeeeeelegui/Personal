import { AnimatePresence, m } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'

type Item = { title: string; content: ReactNode }

/** Acordeón accesible: un elemento abierto a la vez, con botones y regiones ARIA. */
export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()
  return (
    <ul className="divide-y divide-forest/15 border-y border-forest/15">
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${baseId}-b${i}`
        const panelId = `${baseId}-p${i}`
        return (
          <li key={item.title}>
            <h3 className="font-sans text-base">
              <button
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[1.0625rem] font-semibold tracking-normal text-forest sm:py-6"
              >
                <span className="transition-colors group-hover:text-terracotta-deep">{item.title}</span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                    isOpen ? 'rotate-45 border-forest bg-forest text-ivory' : 'border-forest/25 text-forest group-hover:border-forest'
                  }`}
                >
                  <Plus className="size-4" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="max-w-[62ch] pb-6 pr-14 text-stone-deep">{item.content}</div>
                </m.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
