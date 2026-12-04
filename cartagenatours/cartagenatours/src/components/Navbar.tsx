import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Bookmark, House, Menu, X } from 'lucide-react'
import { site } from '../config/site'
import { useBodyLock } from '../hooks/useBodyLock'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { defaultWhatsAppUrl } from '../utils/whatsapp'
import { useSelection } from '../hooks/useSelection'
import { useLang } from '../i18n'
import { cn } from '../utils/cn'
import { Logo } from './Logo'
import { WhatsAppIcon } from './Icons'

const ids = site.nav.map((n) => n.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const active = useScrollSpy(ids, isHome)
  const { slugs, setOpen: openSelection } = useSelection()
  const { lang, t } = useLang()
  useBodyLock(open)
  useEffect(() => setOpen(false), [location.pathname, location.hash])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/95 shadow-[0_2px_18px_-8px_rgba(10,47,87,.35)] backdrop-blur">
      {/* franja tricolor del logo */}
      <div aria-hidden="true" className="h-1 w-full bg-gradient-to-r from-ocean via-turq to-coral" />
      <div className="container-x relative flex h-[60px] items-center justify-between gap-2 sm:h-[68px]">
        <Logo tone="dark" />

        <nav aria-label={t('Principal', 'Main')} className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full bg-navy/95 p-1.5 shadow-lg ring-1 ring-white/10 lg:flex">
          {site.nav.map((n) => {
            const on = isHome && active === n.id
            return (
              <Link key={n.id} to={n.to} aria-current={on ? 'true' : undefined} className={cn('relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.92rem] font-semibold transition-colors', on ? 'bg-white/15 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white')}>
                {n.id === 'inicio' && <House className="h-4 w-4" aria-hidden="true" />}
                {t(n.label, n.en)}
                {on && <span aria-hidden="true" className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-turq" />}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => openSelection(true)} aria-label={`${t('Mi selección', 'My selection')} (${slugs.length})`} className="relative hidden h-10 w-10 place-items-center rounded-full border border-abyss/15 bg-white text-abyss hover:bg-sand min-[400px]:grid">
            <Bookmark className="h-5 w-5" />
            {slugs.length > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-turq px-1 text-[0.65rem] font-bold text-navy">{slugs.length}</span>}
          </button>
          <a href={defaultWhatsAppUrl(lang)} target="_blank" rel="noopener noreferrer" className="btn-wa hidden !min-h-[42px] !px-5 !text-[0.92rem] md:inline-flex">
            <WhatsAppIcon className="h-5 w-5" /> {t('Cotizar ahora', 'Get a quote')}
          </a>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full bg-navy text-white lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t('Cerrar menú', 'Close menu') : t('Abrir menú', 'Open menu')} onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-abyss/10 bg-white lg:hidden">
          <nav aria-label={t('Menú móvil', 'Mobile menu')} className="container-x py-2">
            <ul>
              {site.nav.map((n) => {
                const on = isHome && active === n.id
                return (
                  <li key={n.id}>
                    <Link to={n.to} className={cn('flex items-center justify-between border-b border-abyss/10 py-4 text-lg font-semibold', on && 'text-coral')}>
                      {t(n.label, n.en)}
                      {on && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-turq" />}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <button type="button" onClick={() => { setOpen(false); openSelection(true) }} className="flex w-full items-center justify-between border-b border-abyss/10 py-4 text-lg font-semibold min-[400px]:hidden">
              <span>{t('Mi selección', 'My selection')}</span>
              <span className="grid h-6 min-w-6 place-items-center rounded-full bg-turq px-1.5 text-xs font-bold text-navy">{slugs.length}</span>
            </button>
            <a href={defaultWhatsAppUrl(lang)} target="_blank" rel="noopener noreferrer" className="btn-wa my-4 w-full">
              <WhatsAppIcon className="h-5 w-5" /> {t('Cotizar por WhatsApp', 'Get a quote on WhatsApp')}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
