import { Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { hotel, routes } from '../config/hotel'
import { Button, ButtonLink } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppIcon } from '../components/ui/SocialIcon'
import { waMsg } from '../components/ui/WhatsAppButton'
import { emailUrl, fullAddress, hasEmail, mapsDirectionsUrl, phoneUrl, whatsappUrl } from '../lib/channels'
import { addDaysISO, formatLongDate, todayISO } from '../lib/dates'
import { clean, validateStay, type Errors } from '../lib/validation'

type Field = 'name' | 'checkin' | 'checkout' | 'guests' | 'message'

const empty = { name: '', checkin: '', checkout: '', guests: '2', room: '', message: '' }

/**
 * Contacto: el formulario no guarda ni envía datos a ningún servidor.
 * Redacta el mensaje y lo abre en WhatsApp para que el visitante lo envíe.
 */
export function Contact() {
  const id = useId()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState<Errors<Field>>({})
  const [result, setResult] = useState<{ url: string; blocked: boolean } | null>(null)

  const set = (k: keyof typeof empty, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    const e: Errors<Field> = {}
    if (clean(form.name, 120).length < 3) e.name = 'Escribe tu nombre.'
    Object.assign(e, validateStay(form.checkin, form.checkout, Number(form.guests), 50))
    if (clean(form.message).length > 1000) e.message = 'El mensaje puede tener hasta 1.000 caracteres.'
    setErrors(e)
    if (Object.keys(e).length) {
      document.getElementById(`${id}-${Object.keys(e)[0]}`)?.focus()
      return
    }
    const msg = [
      `Hola, Hotel Tuvalú. Soy ${clean(form.name, 120)} y quisiera reservar:`,
      `• Llegada: ${formatLongDate(form.checkin)}`,
      `• Salida: ${formatLongDate(form.checkout)}`,
      `• Huéspedes: ${form.guests}`,
      form.room ? `• Habitación: ${form.room}` : '',
      form.message ? `\n${clean(form.message, 1000)}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    const url = whatsappUrl(msg)
    const win = window.open(url, '_blank', 'noopener,noreferrer')
    setResult({ url, blocked: win === null })
  }

  const fp = (f: Field) => ({
    id: `${id}-${f}`,
    'aria-invalid': !!errors[f],
    'aria-describedby': errors[f] ? `${id}-${f}-err` : undefined,
  })
  const err = (f: Field) =>
    errors[f] ? (
      <p id={`${id}-${f}-err`} className="field-error">
        {errors[f]}
      </p>
    ) : null

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="bg-sand/60 py-24 sm:py-32">
      <div className="container-hotel grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="kicker">Reservas</p>
            <h2 id="contacto-title" className="mt-5 text-[2.35rem] text-forest sm:text-5xl lg:text-[3.6rem]">
              Nos encantará recibirte en Paipa.
            </h2>
            <p className="mt-6 max-w-[44ch] text-stone-deep">
              Reserva o pregunta por disponibilidad directamente por WhatsApp o por teléfono. Te respondemos con la tarifa para tus fechas.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href={whatsappUrl(waMsg.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 flex items-center gap-5 rounded-2xl bg-forest p-6 text-ivory transition hover:bg-forest-deep"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#1f7a4d] transition group-hover:scale-105">
                <WhatsAppIcon className="size-7" />
              </span>
              <span>
                <span className="block text-sm text-ivory/70">WhatsApp y teléfono</span>
                <span className="block font-serif text-[2rem] leading-tight tracking-tight">{hotel.contact.phoneDisplay}</span>
              </span>
            </a>

            <ul className="mt-6 divide-y divide-forest/15 border-y border-forest/15">
              <Channel icon={<Phone className="size-5" />} label="Llámanos">
                <a href={phoneUrl()} className="hover:text-terracotta-deep">{hotel.contact.phoneDisplay}</a>
              </Channel>
              {hasEmail() && (
                <Channel icon={<Mail className="size-5" />} label="Correo electrónico">
                  <a href={emailUrl()} className="break-all hover:text-terracotta-deep">{hotel.contact.email}</a>
                </Channel>
              )}
              <Channel icon={<MapPin className="size-5" />} label="Dirección">
                <span>{fullAddress()}</span>
                <a href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-deep hover:underline">
                  <Navigation className="size-3.5" aria-hidden /> Obtener indicaciones
                </a>
              </Channel>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="lg:col-span-7 lg:col-start-6">
          <form onSubmit={submit} noValidate className="rounded-2xl bg-white p-6 shadow-[0_30px_60px_-40px_rgba(24,43,37,.4)] sm:p-9">
            <h3 className="font-serif text-[1.75rem] text-forest">Arma tu mensaje de reserva</h3>
            <p className="mt-2 text-[0.9375rem] text-stone-deep">Completa los datos y te lo dejamos listo para enviar por WhatsApp.</p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-name`} className="field-label">Nombre</label>
                <input {...fp('name')} type="text" autoComplete="name" maxLength={120} value={form.name} onChange={(e) => set('name', e.target.value)} className="field-input" />
                {err('name')}
              </div>
              <div>
                <label htmlFor={`${id}-checkin`} className="field-label">Fecha de llegada</label>
                <input
                  {...fp('checkin')}
                  type="date"
                  min={todayISO()}
                  value={form.checkin}
                  onChange={(e) => {
                    const v = e.target.value
                    setForm((f) => ({ ...f, checkin: v, checkout: v && (!f.checkout || f.checkout <= v) ? addDaysISO(v, 1) : f.checkout }))
                    setErrors((x) => ({ ...x, checkin: undefined, checkout: undefined }))
                  }}
                  className="field-input"
                />
                {err('checkin')}
              </div>
              <div>
                <label htmlFor={`${id}-checkout`} className="field-label">Fecha de salida</label>
                <input {...fp('checkout')} type="date" min={form.checkin ? addDaysISO(form.checkin, 1) : addDaysISO(todayISO(), 1)} value={form.checkout} onChange={(e) => set('checkout', e.target.value)} className="field-input" />
                {err('checkout')}
              </div>
              <div>
                <label htmlFor={`${id}-guests`} className="field-label">Huéspedes</label>
                <input {...fp('guests')} type="number" inputMode="numeric" min={1} max={50} value={form.guests} onChange={(e) => set('guests', e.target.value)} className="field-input" />
                {err('guests')}
              </div>
              <div>
                <label htmlFor={`${id}-room`} className="field-label">Habitación</label>
                <select id={`${id}-room`} value={form.room} onChange={(e) => set('room', e.target.value)} className="field-input">
                  <option value="">Sin preferencia</option>
                  {hotel.rooms.map((r) => (
                    <option key={r.id} value={r.name}>{r.name}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-message`} className="field-label">Mensaje <span className="font-normal">(opcional)</span></label>
                <textarea {...fp('message')} rows={3} maxLength={1000} value={form.message} onChange={(e) => set('message', e.target.value)} className="field-input resize-y" placeholder="Hora aproximada de llegada, si vienes en carro, alguna pregunta…" />
                {err('message')}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button type="submit" variant="whatsapp" className="sm:min-w-[15rem]">
                <WhatsAppIcon className="size-[1.15rem]" /> ENVIAR POR WHATSAPP
              </Button>
              <ButtonLink href={phoneUrl()} variant="outline">
                <Phone className="size-4" aria-hidden /> LLAMAR
              </ButtonLink>
            </div>

            <div aria-live="polite">
              {result && (
                <p role="status" className="mt-6 rounded-xl bg-[#1f7a4d]/[0.08] p-4 text-[0.9375rem] text-forest">
                  {result.blocked ? 'Tu mensaje está listo. ' : 'Abrimos WhatsApp con tu mensaje. Envíalo desde allí y te confirmamos disponibilidad. '}
                  <a href={result.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1f7a4d] underline underline-offset-2">
                    {result.blocked ? 'Abrir WhatsApp para enviarlo' : '¿No se abrió? Ábrelo aquí'}
                  </a>
                </p>
              )}
            </div>

            <p className="mt-6 text-[0.8125rem] leading-relaxed text-stone-deep">
              Este formulario no guarda tus datos: solo redacta el mensaje que tú envías por WhatsApp. Al escribirnos, tratamos tus datos según nuestra{' '}
              <a href={routes.dataPolicy} className="font-semibold text-forest underline underline-offset-2">política de tratamiento de datos personales</a>.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Channel({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4 py-5">
      <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-white text-forest [&_svg]:stroke-[1.5]" aria-hidden>
        {icon}
      </span>
      <div className="flex min-w-0 flex-col items-start gap-1">
        <span className="text-[0.8125rem] text-stone-deep">{label}</span>
        <span className="flex flex-col items-start font-semibold text-forest">{children}</span>
      </div>
    </li>
  )
}
