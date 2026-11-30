import { Clock, Coffee, UtensilsCrossed } from 'lucide-react'
import { hotel } from '../config/hotel'
import { WhatsAppButton, waMsg } from '../components/ui/WhatsAppButton'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

export function Restaurant() {
  const [main, dish1, dish2] = hotel.restaurant.photos
  const r = hotel.restaurant

  return (
    <section id="restaurante" aria-labelledby="restaurante-title" className="topo-lines relative overflow-hidden bg-forest py-24 text-ivory sm:py-32">
      <div className="container-hotel grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Composición fotográfica */}
        <div className="relative order-2 lg:order-1 lg:col-span-7 lg:self-start lg:pb-24">
          <Reveal className="aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)] lg:mr-16">
            <Photo photo={main} tone="forest" sizes="(min-width:1024px) 50vw, 100vw" />
          </Reveal>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[52%]">
            {[dish1, dish2].map((p, i) => (
              <Reveal key={i} delay={0.12 + i * 0.08} className="aspect-square overflow-hidden rounded-[var(--radius-photo)] ring-8 ring-forest">
                <Photo photo={p} tone="forest" sizes="25vw" />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5 lg:pl-4">
          <Reveal>
            <p className="kicker !text-sand">Restaurante</p>
            <h2 id="restaurante-title" className="mt-5 text-[2.35rem] sm:text-5xl lg:text-[3.3rem]">
              Buenos momentos también se disfrutan alrededor de la mesa.
            </h2>
            <p className="mt-6 max-w-[48ch] text-ivory/75">
              El hotel cuenta con restaurante propio para que comas sin salir del lugar donde te hospedas, y sirve desayuno americano para empezar el día.
            </p>
            {r.notes && <p className="mt-4 max-w-[48ch] text-ivory/75">{r.notes}</p>}
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-10 divide-y divide-ivory/15 border-y border-ivory/15">
              <InfoRow icon={<Coffee className="size-5" />} label="Desayuno americano" value={r.breakfastHours} />
              <InfoRow icon={<UtensilsCrossed className="size-5" />} label="Restaurante" value={r.restaurantHours} />
              <div className="flex items-start gap-4 py-5">
                <Clock className="mt-0.5 size-5 shrink-0 text-sand" strokeWidth={1.5} aria-hidden />
                <div>
                  <dt className="font-semibold">Servicio a la habitación</dt>
                  <dd className="mt-1 text-sm text-ivory/70">Consulta el servicio disponible con la recepción, abierta las 24 horas.</dd>
                </div>
              </div>
            </dl>
            <WhatsAppButton message={waMsg.restaurant} className="mt-10">
              CONSULTAR POR WHATSAPP
            </WhatsAppButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4 py-5">
      <span className="mt-0.5 shrink-0 text-sand [&_svg]:stroke-[1.5]" aria-hidden>
        {icon}
      </span>
      <div>
        <dt className="font-semibold">{label}</dt>
        <dd className="mt-1 text-sm text-ivory/70">
          {value ? value : <span>Consulta el horario por WhatsApp o con recepción</span>}
        </dd>
      </div>
    </div>
  )
}
