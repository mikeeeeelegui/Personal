import { MapPin, Navigation, Phone } from 'lucide-react'
import { useState } from 'react'
import { hotel } from '../config/hotel'
import { ButtonLink } from '../components/ui/Button'
import { Pending } from '../components/ui/Pending'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppButton, waMsg } from '../components/ui/WhatsAppButton'
import { fullAddress, hasPhone, mapsDirectionsUrl, mapsEmbedUrl, mapsPlaceUrl, mapsSearchUrl, phoneUrl } from '../lib/channels'

export function Location() {
  const [loaded, setLoaded] = useState(false)
  return (
    <section id="ubicacion" aria-labelledby="ubicacion-title" className="bg-sand/60 py-24 sm:py-32">
      <div className="container-hotel grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="ubicacion-title" className="text-[2.35rem] text-forest sm:text-5xl lg:text-[3.6rem]">
              Estamos en Paipa, Boyacá.
            </h2>
            <address className="mt-8 not-italic">
              <a href={mapsPlaceUrl()} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-3 font-serif text-2xl text-forest">
                <MapPin className="mt-1.5 size-5 shrink-0 text-terracotta-deep" aria-hidden />
                <span className="underline decoration-forest/20 decoration-1 underline-offset-[6px] transition group-hover:decoration-terracotta">{fullAddress()}</span>
              </a>
            </address>
            <div className="mt-6 flex items-center gap-3 text-stone-deep">
              <Phone className="size-4 shrink-0 text-moss" aria-hidden />
              {hasPhone() ? (
                <a href={phoneUrl()} className="font-semibold text-forest hover:text-terracotta-deep">
                  {hotel.contact.phoneDisplay}
                </a>
              ) : (
                <span className="flex flex-wrap items-center gap-2">
                  Teléfono <Pending />
                </span>
              )}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={mapsDirectionsUrl()} variant="forest">
                <Navigation className="size-4" aria-hidden /> CÓMO LLEGAR
              </ButtonLink>
              <WhatsAppButton message={waMsg.location} variant="outline">
                PREGUNTAR CÓMO LLEGAR
              </WhatsAppButton>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 border-t border-forest/15 pt-6">
            <h3 className="font-sans text-sm font-bold tracking-normal text-forest">Atractivos de Paipa para visitar</h3>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-[0.9375rem] sm:grid-cols-2">
              {hotel.attractions.map((a) => (
                <li key={a.id}>
                  <a href={mapsSearchUrl(a.mapsQuery)} target="_blank" rel="noopener noreferrer" className="text-stone-deep underline decoration-transparent underline-offset-4 transition hover:text-forest hover:decoration-terracotta">
                    {a.name}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="lg:col-span-7">
          <div className="relative h-[22rem] overflow-hidden rounded-[var(--radius-photo)] bg-sand ring-1 ring-forest/10 sm:h-[28rem] lg:h-full lg:min-h-[32rem]">
            {!loaded && (
              <div className="absolute inset-0 grid place-items-center text-sm text-stone-deep" aria-hidden>
                <span className="inline-flex items-center gap-2">
                  <span className="size-2 animate-pulse rounded-full bg-terracotta" /> Cargando mapa…
                </span>
              </div>
            )}
            <iframe
              title={`Mapa de ubicación de ${hotel.name} en ${fullAddress()}`}
              src={mapsEmbedUrl()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setLoaded(true)}
              className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[1.05]"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
