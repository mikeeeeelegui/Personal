import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getTour, type Tour } from '../data/tours'

const KEY = 'mat:selection:v1'

interface Ctx {
  slugs: string[]
  selected: Tour[]
  has: (slug: string) => boolean
  toggle: (slug: string) => void
  remove: (slug: string) => void
  clear: () => void
  open: boolean
  setOpen: (v: boolean) => void
}

const SelectionContext = createContext<Ctx | null>(null)

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(v) ? v.filter((s) => typeof s === 'string' && getTour(s)) : []
  } catch {
    return []
  }
}

/** "Mi selección": varios servicios para cotizar en un solo mensaje de WhatsApp. */
export function SelectionProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>(read)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(slugs))
    } catch {
      /* almacenamiento no disponible: la selección vive solo en memoria */
    }
  }, [slugs])

  const toggle = useCallback((slug: string) => setSlugs((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug])), [])
  const remove = useCallback((slug: string) => setSlugs((s) => s.filter((x) => x !== slug)), [])
  const clear = useCallback(() => setSlugs([]), [])

  const value = useMemo<Ctx>(
    () => ({
      slugs,
      selected: slugs.map(getTour).filter((t): t is Tour => Boolean(t)),
      has: (slug) => slugs.includes(slug),
      toggle,
      remove,
      clear,
      open,
      setOpen,
    }),
    [slugs, toggle, remove, clear, open],
  )
  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>
}

export function useSelection() {
  const c = useContext(SelectionContext)
  if (!c) throw new Error('useSelection debe usarse dentro de SelectionProvider')
  return c
}
