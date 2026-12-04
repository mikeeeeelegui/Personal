import { Mail, MapPin, Phone } from 'lucide-react'
import { steps } from '../data/content'
import { site } from '../config/site'
import { defaultWhatsAppUrl } from '../utils/whatsapp'
import { useLang } from '../i18n'
import { QuoteForm } from './QuoteForm'
import { Reveal } from './Reveal'
import { InstagramIcon, WhatsAppIcon } from './Icons'

const stepColors = ['#F9A800', '#27B5D6', '#FFFFFF']

/** Contacto + cotización en una sola sección. */
export function Contacto() {
  const { lang, t } = useLang()
  const c = site.contact
  return (
    <section id="contacto" className="relative overflow-hidden bg-gradient-to-br from-navy via-[#0A4A8F] to-coral py-16 text-white sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-turq/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="mb-3 flex items-center gap-2 text-[0.74rem] font-bold uppercase tracking-[0.14em] text-turq"><span aria-hidden="true" className="h-1 w-8 rounded-full bg-turq" />{t('Contacto', 'Contact')}</p>
            <h2 className="text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.08] !text-white">
              {t('Hablemos de ', 'Let’s talk about ')}
              <em className="!text-turq">{t('tu viaje.', 'your trip.')}</em>
            </h2>
            <p className="mt-4 text-base text-white/85 sm:text-lg">{t('Cuéntanos qué plan quieres y te respondemos por WhatsApp con disponibilidad y precio.', 'Tell us which plan you want and we will reply on WhatsApp with availability and price.')}</p>
          </Reveal>

          <ol className="mt-8 space-y-5">
            {steps.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={i * 0.08} y={16} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full font-mono text-sm font-extrabold text-navy shadow-lg" style={{ backgroundColor: stepColors[i] }}>{s.n}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold !text-white">{t(s.title, s.en)}</h3>
                    <p className="text-sm text-white/80">{t(s.text, s.textEn)}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-3 text-[0.95rem]">
              <li>
                <a href={defaultWhatsAppUrl(lang)} target="_blank" rel="noopener noreferrer" className="btn-wa w-full sm:w-auto">
                  <WhatsAppIcon className="h-5 w-5" /> {t('Escribir por WhatsApp', 'Message us on WhatsApp')}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/90">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-turq" aria-hidden="true" />
                <span>{c.address ? `${c.address}, ` : ''}{t(c.locationLabel, 'Cartagena de Indias, Colombia')}</span>
              </li>
              {c.instagram && (
                <li>
                  <a href={c.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/90 hover:text-white">
                    <InstagramIcon className="h-5 w-5 shrink-0 text-turq" /> Instagram
                  </a>
                </li>
              )}
              {c.email && (
                <li>
                  <a href={`mailto:${c.email}`} className="flex items-center gap-3 text-white/90 hover:text-white">
                    <Mail className="h-5 w-5 shrink-0 text-turq" aria-hidden="true" /> {c.email}
                  </a>
                </li>
              )}
              {c.phone && (
                <li className="flex items-center gap-3 text-white/90">
                  <Phone className="h-5 w-5 shrink-0 text-turq" aria-hidden="true" /> {c.phone}
                </li>
              )}
            </ul>
          </Reveal>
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
