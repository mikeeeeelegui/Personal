import {
  Accessibility,
  ConciergeBell,
  Coffee,
  HandPlatter,
  Presentation,
  SquareParking,
  UtensilsCrossed,
  WashingMachine,
  Wifi,
  type LucideIcon,
} from 'lucide-react'
import { hotel } from '../config/hotel'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppButton, waMsg } from '../components/ui/WhatsAppButton'

const icons: Record<string, LucideIcon> = {
  restaurant: UtensilsCrossed,
  breakfast: Coffee,
  wifi: Wifi,
  parking: SquareParking,
  reception: ConciergeBell,
  roomService: HandPlatter,
  meeting: Presentation,
  accessibility: Accessibility,
  laundry: WashingMachine,
}

export function Services() {
  const facilities = hotel.gallery.find((g) => g.category === 'Recepción y zonas comunes') ?? hotel.aboutPhoto
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="bg-sand/60 py-24 sm:py-32">
      <div className="container-hotel grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 id="servicios-title" className="text-[2.35rem] text-forest sm:text-5xl">
                Servicios pensados para tu estadía.
              </h2>
              <p className="mt-6 max-w-[42ch] text-stone-deep">
                Lo que encuentras en Hotel Tuvalú durante tu visita a Paipa, desde el desayuno hasta la atención en recepción a cualquier hora.
              </p>
              <WhatsAppButton message={waMsg.services} variant="forest" className="mt-8">
                PREGUNTAR POR WHATSAPP
              </WhatsAppButton>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)] lg:block">
              <Photo photo={facilities} tone="ivory" sizes="30vw" />
            </Reveal>
          </div>
        </div>

        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {hotel.services.map((s, i) => {
            const Icon = icons[s.icon] ?? ConciergeBell
            return (
              <Reveal as="li" key={s.id} delay={(i % 2) * 0.06} y={14} className="group border-t border-forest/15 py-7">
                <div className="flex gap-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ivory text-forest ring-1 ring-forest/10 transition-all duration-500 ease-[var(--ease-hotel)] group-hover:bg-forest group-hover:text-ivory">
                    <Icon className="size-[1.3rem] transition-transform duration-500 ease-[var(--ease-hotel)] group-hover:scale-110" strokeWidth={1.5} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-sans text-[1.0625rem] font-bold tracking-normal text-forest">{s.title}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-stone-deep">
                      {s.description}
                      {s.free === true && ' Sin costo adicional.'}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
          {hotel.airportTransfer.show && (
            <li className="border-t border-forest/15 py-7 text-[0.9375rem] text-stone-deep sm:col-span-2">{hotel.airportTransfer.text}</li>
          )}
        </ul>
      </div>
    </section>
  )
}
