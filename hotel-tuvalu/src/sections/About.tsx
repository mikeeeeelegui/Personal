import { MapPin } from 'lucide-react'
import { hotel } from '../config/hotel'
import { ButtonLink } from '../components/ui/Button'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppButton, waMsg } from '../components/ui/WhatsAppButton'

export function About() {
  return (
    <section id="hotel" aria-labelledby="hotel-title" className="overflow-hidden py-24 sm:py-32">
      <div className="container-hotel grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-5 lg:col-start-1">
          {/* El arco remite a la arquitectura colonial boyacense */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[var(--radius-photo)] sm:mx-auto sm:max-w-md lg:max-w-none">
            <Photo photo={hotel.aboutPhoto} sizes="(min-width:1024px) 40vw, 90vw" briefPosition="top" />
          </div>
          <div className="absolute -bottom-6 right-0 flex items-center gap-3 rounded-full bg-forest py-3 pl-3 pr-5 text-ivory shadow-xl sm:right-6 lg:-right-8">
            <span className="grid size-9 place-items-center rounded-full bg-terracotta-deep">
              <MapPin className="size-4" aria-hidden />
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-semibold">{hotel.address.street}</span>
              <span className="text-ivory/70">Casco urbano de Paipa</span>
            </span>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="kicker">El hotel</p>
            <h2 id="hotel-title" className="mt-5 text-[2.35rem] text-forest sm:text-5xl lg:text-[3.6rem]">
              Un lugar para disfrutar Paipa a tu manera.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[56ch] font-serif text-[1.3rem] font-[350] leading-[1.55] text-ink/85">
              En Hotel Tuvalú queremos ofrecerte un espacio acogedor para descansar y disfrutar de tu visita a Paipa.
            </p>
            <p className="mt-5 max-w-[58ch] text-stone-deep">
              Nuestra propuesta combina comodidad, atención y servicios pensados para acompañarte durante tu estadía en uno de los destinos turísticos más representativos de Boyacá. Desde el centro del municipio llegas con facilidad a sus termales, al Lago Sochagota y al Pantano de Vargas.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-forest/15 pt-6">
              <div>
                <dt className="text-[0.8125rem] text-stone-deep">Habitaciones</dt>
                <dd className="mt-1 font-serif text-3xl text-forest">{hotel.roomCount}</dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] text-stone-deep">Recepción</dt>
                <dd className="mt-1 font-serif text-3xl text-forest">24 h</dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] text-stone-deep">RNT</dt>
                <dd className="mt-1 font-serif text-3xl text-forest">{hotel.rnt}</dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton message={waMsg.general} />
              <ButtonLink href="#galeria" variant="outline">
                VER INSTALACIONES
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
