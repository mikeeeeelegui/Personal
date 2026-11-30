import { AnimatePresence, m } from 'framer-motion'
import { Phone } from 'lucide-react'
import { hotel } from '../../config/hotel'
import { hasWhatsApp, phoneUrl, whatsappUrl } from '../../lib/channels'
import { useScrolled } from '../../lib/useScrollState'
import { WhatsAppIcon } from '../ui/SocialIcon'

/**
 * - Escritorio: botón flotante de WhatsApp (solo si el número está configurado).
 * - Móvil: barra inferior fija con "Reservar" y WhatsApp, siempre al alcance del pulgar.
 */
export function FloatingActions() {
  const visible = useScrolled(320)
  const wa = hasWhatsApp()
  const waHref = whatsappUrl('Hola, Hotel Tuvalú. Quisiera consultar disponibilidad.')

  return (
    <>
      {wa && (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbenos por WhatsApp (se abre en una pestaña nueva)"
          className="group fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,.45)] transition hover:scale-105 hover:bg-[#186640] md:grid"
        >
          <WhatsAppIcon className="size-7" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-forest px-3 py-1.5 text-xs font-semibold text-ivory opacity-0 transition group-hover:opacity-100">
            Escríbenos
          </span>
        </a>
      )}

      <AnimatePresence>
        {visible && (
          <m.div
            className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-ivory/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex gap-2">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1f7a4d] py-3.5 text-[0.8125rem] font-bold tracking-[0.12em] text-white active:scale-[0.98]">
                <WhatsAppIcon className="size-5" /> RESERVAR
              </a>
              <a href={phoneUrl()} aria-label={`Llamar al ${hotel.contact.phoneDisplay}`} className="flex items-center justify-center gap-2 rounded-full border border-forest/25 px-5 text-[0.8125rem] font-bold tracking-[0.08em] text-forest">
                <Phone className="size-4" aria-hidden /> LLAMAR
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
