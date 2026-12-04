import { benefits } from '../data/content'
import { tours, categories } from '../data/tours'
import { Reveal } from './Reveal'
import { useLang } from '../i18n'

const tints = ['#0B6BC9', '#F9A800', '#0E9F8E', '#6B3F08', '#4B3FA3', '#2F8F4E']

export function WhyUs() {
  const { t } = useLang()
  const stats: [string, string][] = [
    [String(tours.length), t('experiencias', 'experiences', 'expériences')],
    [String(categories.length), t('categorías', 'categories', 'catégories')],
    ['1:1', t('atención por WhatsApp', 'WhatsApp support', 'assistance WhatsApp')],
  ]
  return (
    <section id="nosotros" className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-3 flex items-center justify-center gap-2"><span aria-hidden="true" className="h-1 w-8 rounded-full bg-turq" />{t('Nosotros', 'About us', 'À propos')}</p>
            <h2 className="text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.08]">
              {t('Un viaje bien cuidado empieza ', 'A well-looked-after trip starts ')}
              <em>{t('con una buena charla.', 'with a good chat.')}</em>
            </h2>
            <p className="mt-4 text-base text-abyss/70 sm:text-lg">{t('Te escuchamos, te orientamos y te ayudamos a elegir la experiencia que mejor encaja con tu viaje.', 'We listen, guide you and help you choose the experience that best fits your trip.')}</p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-2 sm:gap-3">
            {stats.map(([n, label], i) => (
              <div key={label} className="rounded-2xl px-4 py-5 text-center text-white shadow-md" style={{ backgroundColor: ['#0A2F57', '#0B6BC9', '#0E9F8E', '#6B3F08'][i] }}>
                <dt className="font-display text-3xl font-semibold sm:text-4xl">{n}</dt>
                <dd className="mt-1 text-xs font-semibold uppercase tracking-wider opacity-90">{label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <li key={b.title}>
              <Reveal delay={(i % 3) * 0.08} y={20} className="group h-full rounded-2xl bg-sand p-6 ring-1 ring-abyss/10 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="h-full" style={{ ['--tint' as string]: tints[i % tints.length] }}>
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl text-white shadow-md" style={{ backgroundColor: tints[i % tints.length], color: tints[i % tints.length] === '#F9A800' ? '#3B2208' : '#fff' }}>
                    <b.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl leading-tight">{t(b.title, b.en)}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-abyss/70">{t(b.text, b.textEn)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
