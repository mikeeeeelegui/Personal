import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { tours } from '../data/tours'
import { Reveal, RevealLines } from './Reveal'
import { useLang } from '../i18n'
import { localizeTour } from '../i18n/localize.ts'

export function Plankton() {
  const { lang, t } = useLang()
  const list = tours.filter((x) => x.features.includes('plancton')).map((x) => localizeTour(x, lang))
  return (
    <section id="plancton" className="relative isolate overflow-hidden bg-[#031a24] py-24 text-sand sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-80" style={{ background: 'radial-gradient(60% 50% at 70% 40%, rgba(64,201,194,.28), transparent 70%), radial-gradient(40% 40% at 20% 80%, rgba(13,82,102,.6), transparent 70%)' }} />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {Array.from({ length: 26 }).map((_, i) => (
          <span key={i} className="absolute h-1 w-1 rounded-full bg-turq/80 shadow-[0_0_12px_3px_rgba(64,201,194,.7)] motion-safe:animate-pulse" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${(i % 7) * 0.4}s`, opacity: 0.35 + ((i * 13) % 6) / 10 }} />
        ))}
      </div>
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow mb-4 !text-turq">{t('Experiencia nocturna', 'Night experience')}</p>
          </Reveal>
          <RevealLines
            className="text-[clamp(2.29rem,4.8vw,4.00rem)] font-medium leading-[0.98] tracking-tight"
            lines={[t('Cuando el mar', 'When the sea'), <em key="e" className="font-normal text-turq">{t('se enciende.', 'lights up.')}</em>]}
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-sand/80">
              {t('El plancton luminoso convierte el agua en destellos azules al moverla. Varios de nuestros planes incluyen esta actividad: un espectáculo natural que nuestro catálogo describe como uno de los más impresionantes del Caribe.', 'Glowing plankton turns the water into blue sparks when you move it. Several of our plans include this activity: a natural spectacle our catalog describes as one of the most impressive in the Caribbean.')}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-6">
          <ul className="grid gap-3">
            {list.slice(0, 6).map((x) => (
              <li key={x.slug}>
                <Link to={`/tour/${x.slug}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-sand/15 bg-abyss/50 px-6 py-5 backdrop-blur transition hover:border-turq/60 hover:bg-abyss">
                  <span className="flex items-center gap-4">
                    <Sparkles className="h-5 w-5 shrink-0 text-turq" aria-hidden="true" />
                    <span className="font-display text-2xl leading-tight">{x.title}</span>
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-turq transition group-hover:translate-x-1">{t('Ver', 'View')} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
