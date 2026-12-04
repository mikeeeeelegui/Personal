import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Trash2, X } from 'lucide-react'
import { useSelection } from '../hooks/useSelection'
import { useBodyLock } from '../hooks/useBodyLock'
import { QuoteForm } from './QuoteForm'
import { useLang } from '../i18n'
import { localizeTour } from '../i18n/localize.ts'

export function SelectionDrawer() {
  const { lang, t } = useLang()
  const { open, setOpen, selected: selectedBase, remove, clear } = useSelection()
  const selected = selectedBase.map((x) => localizeTour(x, lang))
  const closeRef = useRef<HTMLButtonElement>(null)
  useBodyLock(open)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-abyss/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t('Mi selección de experiencias', 'My selection of experiences')}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-lg flex-col overflow-y-auto bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between bg-sand/95 px-6 py-5 backdrop-blur">
              <div>
                <h2 className="font-display text-3xl font-semibold">{t('Mi selección', 'My selection')}</h2>
                <p className="text-sm text-abyss/60">{selected.length} {selected.length === 1 ? t('experiencia', 'experience') : t('experiencias', 'experiences')}</p>
              </div>
              <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label={t('Cerrar mi selección', 'Close my selection')} className="grid h-11 w-11 place-items-center rounded-full border border-abyss/20 hover:bg-abyss hover:text-sand">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 px-6 pb-10">
              {selected.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-abyss/25 p-8 text-center">
                  <p className="font-display text-2xl">{t('Todavía no hay planes aquí', 'No plans here yet')}</p>
                  <p className="mt-2 text-sm text-abyss/65">{t('Toca el marcador en cualquier tarjeta para guardar un plan y cotizarlo junto con otros.', 'Tap the bookmark on any card to save a plan and quote it together with others.')}</p>
                  <Link to="/#experiencias" onClick={() => setOpen(false)} className="btn-ghost-dark mt-5">
                    {t('Explorar experiencias', 'Explore experiences')}
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-abyss/10 rounded-2xl bg-white ring-1 ring-abyss/10">
                  {selected.map((x) => (
                    <li key={x.slug} className="flex items-center justify-between gap-3 px-4 py-3.5">
                      <Link to={`/tour/${x.slug}`} onClick={() => setOpen(false)} className="font-semibold hover:text-ocean">
                        {x.title}
                      </Link>
                      <button type="button" onClick={() => remove(x.slug)} aria-label={`${t('Quitar', 'Remove')} ${x.title}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-abyss/55 hover:bg-sand hover:text-coral">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {selected.length > 1 && (
                <button type="button" onClick={clear} className="text-xs font-bold text-ocean underline underline-offset-4">
                  {t('Vaciar selección', 'Clear selection')}
                </button>
              )}
              <QuoteForm tours={selected} />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
