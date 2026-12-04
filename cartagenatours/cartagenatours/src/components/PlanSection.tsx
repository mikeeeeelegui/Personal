import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { steps } from '../data/content'
import { QuoteForm } from './QuoteForm'
import { Reveal, RevealLines } from './Reveal'
import { useLang } from '../i18n'

export function PlanSection() {
  const { t } = useLang()
  const tl = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: tl, offset: ['start 0.8', 'end 0.6'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section id="planear" className="bg-[#EEF5FC] py-16 sm:py-24">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-4">{t('Planea tu viaje', 'Plan your trip')}</p>
          </Reveal>
          <RevealLines
            className="text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.08]"
            lines={[t('Cotizar es', 'Getting a quote is'), <em key="e" className="font-normal text-ocean">{t('así de simple.', 'this simple.')}</em>]}
          />
          <ol ref={tl} className="relative mt-12 space-y-10 pl-0">
            <span aria-hidden="true" className="absolute bottom-4 left-[1.45rem] top-4 w-0.5 bg-abyss/10" />
            <motion.span aria-hidden="true" style={{ height: h }} className="absolute left-[1.45rem] top-4 w-0.5 bg-gradient-to-b from-turq to-sun" />
            {steps.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={i * 0.1} y={18} className="flex gap-5">
                  <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-turq font-mono text-sm font-bold text-abyss shadow-[0_6px_16px_-4px_rgba(249,168,0,.7)]">{s.n}</span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{t(s.title, s.en)}</h3>
                    <p className="mt-1 text-abyss/70">{t(s.text, s.textEn)}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <div data-hide-cta>
              <QuoteForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
