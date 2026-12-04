import { Quote } from 'lucide-react'
import { testimonials } from '../data/testimonials'
import { Reveal, RevealLines } from './Reveal'
import { useLang } from '../i18n'

/** Solo se muestra cuando hay testimonios reales en src/data/testimonials.ts */
export function Testimonials() {
  const { t } = useLang()
  if (testimonials.length === 0) return null
  return (
    <section aria-labelledby="testimonios" className="bg-sand py-24 sm:py-28">
      <div className="container-x">
        <p className="eyebrow mb-4">{t('Viajeros', 'Travelers')}</p>
        <RevealLines as="h2" className="text-[clamp(2.11rem,4.0vw,3.52rem)] font-medium leading-none" lines={[t('Lo que cuentan quienes ya viajaron.', 'What those who already traveled say.')]} />
        <ul id="testimonios" className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={t.name + i}>
              <Reveal delay={i * 0.08} className="h-full rounded-[28px] bg-white p-8 ring-1 ring-abyss/10">
                <Quote className="mb-4 h-7 w-7 text-coral" aria-hidden="true" />
                <blockquote className="font-display text-2xl leading-snug">“{t.quote}”</blockquote>
                <p className="mt-6 text-sm font-bold">{t.name}</p>
                {(t.origin || t.tour) && <p className="text-xs text-abyss/60">{[t.origin, t.tour].filter(Boolean).join(' · ')}</p>}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
