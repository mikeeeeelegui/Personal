import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { Reveal, RevealLines } from './Reveal'
import { cn } from '../utils/cn'
import { useLang } from '../i18n'
import { faqs } from '../data/content'


export function Faq() {
  const { t } = useLang()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-4">{t('Preguntas frecuentes', 'Frequently asked questions')}</p>
          </Reveal>
          <RevealLines className="text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.08]" lines={[t('Antes de', 'Before we'), <em key="e" className="font-normal text-ocean">{t('zarpar.', 'set sail.')}</em>]} />
        </div>
        <div className="lg:col-span-7">
          <ul className="divide-y divide-abyss/15 border-y border-abyss/15">
            {faqs.map((f, i) => {
              const isOpen = open === i
              return (
                <li key={f.q}>
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                      <span className="font-display text-2xl font-medium sm:text-[1.7rem]">{t(f.q, f.qEn)}</span>
                      <Plus className={cn('h-6 w-6 shrink-0 text-coral transition-transform duration-300', isOpen && 'rotate-45')} aria-hidden="true" />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div id={`faq-${i}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                        <p className="pb-6 pr-10 leading-relaxed text-abyss/75">{t(f.a, f.aEn)}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
