import { AnimatePresence, m } from 'framer-motion'
import { MapPin, Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { hotel } from '../../config/hotel'
import { fullAddress, hasPhone, mapsPlaceUrl, phoneUrl, whatsappUrl } from '../../lib/channels'
import { WhatsAppIcon } from '../ui/SocialIcon'
import { waMsg } from '../ui/WhatsAppButton'
import { useActiveSection, useScrolled } from '../../lib/useScrollState'
import { ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { navItems } from './nav'

const ids = navItems.map((n) => n.id)

export function Header() {
  const scrolled = useScrolled(40)
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const solid = scrolled || open

  useEffect(() => {
    if (!open) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ease-[var(--ease-hotel)] ${
        scrolled && !open ? 'bg-ivory/95 py-3 shadow-[0_1px_0_rgba(35,61,53,.08)] backdrop-blur-md' : open ? 'bg-forest py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container-hotel relative z-10 flex items-center justify-between gap-6">
        <a href="#inicio" aria-label={`${hotel.name}, ir al inicio`} onClick={() => setOpen(false)} className="relative z-10">
          <Logo tone={scrolled && !open ? 'dark' : 'light'} />
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {navItems.slice(1).map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative rounded-full px-3 py-2 text-[0.875rem] font-semibold transition-colors duration-300 ${
                      scrolled ? 'text-forest/80 hover:text-forest' : 'text-ivory/85 hover:text-ivory'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-terracotta transition-transform duration-500 ease-[var(--ease-hotel)] ${
                        isActive && scrolled ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href={whatsappUrl(waMsg.general)} className="max-sm:!hidden !px-5 !py-3" variant={solid && !open ? 'forest' : 'whatsapp'} aria-label="Reservar por WhatsApp">
            <WhatsAppIcon className="size-4" /> RESERVAR
          </ButtonLink>
          <button
            className={`relative z-10 grid size-11 place-items-center rounded-full transition lg:hidden ${
              solid && !open ? 'text-forest hover:bg-forest/10' : 'text-ivory hover:bg-ivory/10'
            }`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu-movil"
            className="topo-lines fixed inset-0 z-0 flex flex-col overflow-y-auto bg-forest px-6 pb-8 pt-28 text-ivory lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Menú móvil">
              <ul className="space-y-1">
                {navItems.map((item, i) => (
                  <m.li
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.045, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className={`block py-2 font-serif text-[2.1rem] leading-tight transition-colors ${active === item.id ? 'text-sand' : 'text-ivory/90 hover:text-sand'}`}
                    >
                      {item.label}
                    </a>
                  </m.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-5 pt-10">
              <ButtonLink href={whatsappUrl(waMsg.general)} variant="whatsapp" className="w-full">
                <WhatsAppIcon className="size-[1.15rem]" /> RESERVAR POR WHATSAPP
              </ButtonLink>
              <div className="flex flex-col gap-3 text-sm text-ivory/75">
                <a href={mapsPlaceUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 hover:text-ivory">
                  <MapPin className="mt-0.5 size-4 shrink-0" /> {fullAddress()}
                </a>
                {hasPhone() && (
                  <a href={phoneUrl()} className="inline-flex items-center gap-2 hover:text-ivory">
                    <Phone className="size-4" /> Llamar al {hotel.contact.phoneDisplay}
                  </a>
                )}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
