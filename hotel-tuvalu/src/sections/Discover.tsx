import { ArrowUpRight, MapPin } from 'lucide-react'
import { hotel } from '../config/hotel'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'
import { ButtonLink } from '../components/ui/Button'
import { WhatsAppButton, waMsg } from '../components/ui/WhatsAppButton'
import { mapsSearchUrl } from '../lib/channels'

export function Discover() {
  const [featured, ...rest] = hotel.attractions
  return (
    <section id="paipa" aria-labelledby="paipa-title" className="py-24 sm:py-32">
      <div className="container-hotel">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="kicker">Descubre Paipa</p>
            <h2 id="paipa-title" className="mt-5 text-[2.35rem] text-forest sm:text-5xl lg:text-[3.6rem]">
              Paipa, un destino que merece ser descubierto.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-stone-deep">
              Paipa es conocida en todo el país por sus aguas termales. A eso se suman el Lago Sochagota, su parque principal y la historia de la independencia en el Pantano de Vargas.
            </p>
          </Reveal>
        </div>

        {/* Atractivo principal: las piscinas termales */}
        {featured && (
          <Reveal className="mt-16">
            <article className="grid overflow-hidden rounded-[calc(var(--radius-photo)+0.25rem)] bg-forest text-ivory lg:grid-cols-12">
              <div className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[30rem]">
                <Photo photo={featured.photo} tone="forest" sizes="(min-width:1024px) 60vw, 100vw" />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
                <p className="inline-flex items-center gap-1.5 text-sm text-sand">
                  <MapPin className="size-3.5" aria-hidden /> {featured.location}
                </p>
                <h3 className="mt-4 text-[2.3rem] sm:text-[2.8rem]">{featured.name}</h3>
                <p className="mt-4 max-w-[44ch] text-ivory/80">{featured.description}</p>
                {featured.photo.credit && <p className="mt-2 text-xs text-ivory/50">Foto: {featured.photo.credit}</p>}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <WhatsAppButton message={waMsg.paipa}>RESERVAR MI VISITA</WhatsAppButton>
                  <ButtonLink href={mapsSearchUrl(featured.mapsQuery)} variant="outline-light">
                    VER EN EL MAPA
                  </ButtonLink>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {rest.map((item, i) => (
            <Attraction key={item.id} item={item} className={i === 1 ? 'md:mt-16' : ''} ratio="aspect-[4/3]" />
          ))}
        </div>

        <p className="mt-16 border-t border-forest/15 pt-6 text-[0.8125rem] text-stone-deep">
          Los lugares de esta sección son atractivos turísticos del municipio de Paipa, operados por terceros. No hacen parte de las instalaciones ni de los servicios de Hotel Tuvalú.
        </p>
      </div>
    </section>
  )
}

type Item = (typeof hotel.attractions)[number]

function Attraction({ item, className, ratio }: { item: Item; className: string; ratio: string }) {
  if (!item) return null
  return (
    <Reveal className={className}>
      <article className="group">
        <a
          href={mapsSearchUrl(item.mapsQuery)}
          target="_blank"
          rel="noopener noreferrer"
          className={`block overflow-hidden rounded-[var(--radius-photo)] ${ratio}`}
          tabIndex={-1}
          aria-hidden
        >
          <span className="block h-full w-full transition-transform duration-[1.4s] ease-[var(--ease-hotel)] group-hover:scale-[1.04]">
            <Photo photo={item.photo} sizes="(min-width:768px) 50vw, 100vw" />
          </span>
        </a>
        <div className="mt-6 grid gap-4">
          <div>
            <h3 className="text-[1.75rem] text-forest">{item.name}</h3>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-stone-deep">
              <MapPin className="size-3.5 text-terracotta-deep" aria-hidden /> {item.location}
            </p>
            <p className="mt-3 max-w-[46ch] text-stone-deep">{item.description}</p>
            {item.photo.credit && <p className="mt-2 text-xs text-stone">Foto: {item.photo.credit}</p>}
          </div>
          <a
            href={mapsSearchUrl(item.mapsQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-forest/25 px-4 py-2 text-[0.8125rem] font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-ivory"
            aria-label={`Conocer más sobre ${item.name} en Google Maps (se abre en una pestaña nueva)`}
          >
            Conocer más <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
      </article>
    </Reveal>
  )
}
