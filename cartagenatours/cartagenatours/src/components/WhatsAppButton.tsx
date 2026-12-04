import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '../i18n'
import { site } from '../config/site'
import { defaultWhatsAppUrl } from '../utils/whatsapp'
import { useHideCtaOnVisible } from '../hooks/useHideOnVisible'
import { WhatsAppIcon } from './Icons'

/** Botón flotante (escritorio) + barra inferior fija (móvil). */
export function WhatsAppButton() {
  const { pathname } = useLocation()
  const [past, setPast] = useState(false)
  const hiddenByForm = useHideCtaOnVisible([pathname])

  useEffect(() => {
    const on = () => setPast(window.scrollY > 300)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const { lang, t } = useLang()
  const url = defaultWhatsAppUrl(lang)
  const showBar = past && !hiddenByForm

  return (
    <>
      {/* Escritorio / tablet */}
      <div className="group fixed bottom-6 right-6 z-40 hidden md:block">
        <span
          role="tooltip"
          className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-abyss px-4 py-2 text-xs font-bold text-sand opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100"
        >
          {t('Escríbenos por WhatsApp', 'Message us on WhatsApp')}
        </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('Escribir a la agencia por WhatsApp', 'Message the agency on WhatsApp')}
          className="grid h-16 w-16 place-items-center rounded-full bg-[#15924B] text-white shadow-[0_14px_34px_-8px_rgba(21,146,75,.7)] transition hover:scale-105 motion-safe:animate-waPulse"
        >
          <WhatsAppIcon className="h-8 w-8" />
        </a>
      </div>

      {/* Móvil */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: 90 }}
            animate={{ y: 0 }}
            exit={{ y: 90 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-abyss/10 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden"
          >
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn-wa w-full !min-h-[52px]">
              <WhatsAppIcon className="h-5 w-5" /> {t('Cotizar por WhatsApp', 'Get a quote on WhatsApp')}
            </a>
            <span className="sr-only">{site.name}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
