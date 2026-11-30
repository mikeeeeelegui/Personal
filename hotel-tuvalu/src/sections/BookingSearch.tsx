import { CalendarDays, Info, Minus, Plus, Users } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { hotel } from '../config/hotel'
import { Button } from '../components/ui/Button'
import { phoneUrl, whatsappUrl } from '../lib/channels'
import { WhatsAppIcon } from '../components/ui/SocialIcon'
import { addDaysISO, formatLongDate, nightsBetween, todayISO } from '../lib/dates'
import { validateStay, type Errors } from '../lib/validation'

type Field = 'checkin' | 'checkout' | 'guests'

/**
 * Consulta de disponibilidad. No simula disponibilidad ni confirma reservas:
 * envía la solicitud al canal real configurado (motor de reservas, WhatsApp
 * o formulario de contacto, en ese orden).
 */
export function BookingSearch() {
  const id = useId()
  const [checkin, setCheckin] = useState('')
  const [checkout, setCheckout] = useState('')
  const [guests, setGuests] = useState(2)
  const [roomType, setRoomType] = useState('')
  const [errors, setErrors] = useState<Errors<Field>>({})
  const [notice, setNotice] = useState('')
  const [waLink, setWaLink] = useState('')

  const rooms = hotel.rooms
  const max = hotel.booking.maxGuests
  const nights = checkin && checkout ? nightsBetween(checkin, checkout) : 0

  const onCheckin = (v: string) => {
    setCheckin(v)
    if (v && (!checkout || checkout <= v)) setCheckout(addDaysISO(v, 1))
    setErrors((e) => ({ ...e, checkin: undefined, checkout: undefined }))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setNotice('')
    const errs = validateStay(checkin, checkout, guests, max)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`${id}-${Object.keys(errs)[0]}`)?.focus()
      return
    }

    const msg = [
      `Hola, Hotel Tuvalú. Quisiera saber si tienen disponibilidad:`,
      `• Llegada: ${formatLongDate(checkin)}`,
      `• Salida: ${formatLongDate(checkout)} (${nights} ${nights === 1 ? 'noche' : 'noches'})`,
      `• Huéspedes: ${guests}`,
      roomType ? `• Habitación: ${roomType}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    const url = whatsappUrl(msg)
    setWaLink(url)
    const win = window.open(url, '_blank', 'noopener,noreferrer')
    setNotice(
      win === null
        ? 'Tu mensaje está listo. Toca "Abrir WhatsApp" para enviarlo al hotel.'
        : 'Abrimos WhatsApp con tu consulta lista. Envía el mensaje y te confirmamos disponibilidad.',
    )
  }

  const err = (f: Field) =>
    errors[f] ? (
      <p id={`${id}-${f}-err`} className="field-error">
        {errors[f]}
      </p>
    ) : null

  return (
    <section id="reservar" aria-labelledby={`${id}-title`} className="relative z-20 bg-ivory pb-6">
      <div className="container-hotel">
        <form
          onSubmit={submit}
          noValidate
          className="-mt-14 rounded-2xl bg-white p-5 shadow-[0_30px_60px_-30px_rgba(24,43,37,.35)] ring-1 ring-forest/[0.06] sm:-mt-16 sm:p-7 lg:p-8"
        >
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 id={`${id}-title`} className="font-serif text-2xl text-forest sm:text-[1.75rem]">
              Consulta disponibilidad
            </h2>
            {nights > 0 && (
              <p className="text-sm text-stone-deep" aria-live="polite">
                {nights} {nights === 1 ? 'noche' : 'noches'} · {guests} {guests === 1 ? 'huésped' : 'huéspedes'}
              </p>
            )}
          </div>

          <div className={`grid gap-4 sm:grid-cols-2 ${rooms.length ? 'lg:grid-cols-[1fr_1fr_0.9fr_1fr_auto]' : 'lg:grid-cols-[1fr_1fr_0.9fr_auto]'} lg:items-start`}>
            <div>
              <label htmlFor={`${id}-checkin`} className="field-label">
                Fecha de llegada
              </label>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-stone" aria-hidden />
                <input
                  id={`${id}-checkin`}
                  type="date"
                  required
                  min={todayISO()}
                  value={checkin}
                  onChange={(e) => onCheckin(e.target.value)}
                  aria-invalid={!!errors.checkin}
                  aria-describedby={errors.checkin ? `${id}-checkin-err` : undefined}
                  className="field-input pl-10"
                />
              </div>
              {err('checkin')}
            </div>

            <div>
              <label htmlFor={`${id}-checkout`} className="field-label">
                Fecha de salida
              </label>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-stone" aria-hidden />
                <input
                  id={`${id}-checkout`}
                  type="date"
                  required
                  min={checkin ? addDaysISO(checkin, 1) : addDaysISO(todayISO(), 1)}
                  value={checkout}
                  onChange={(e) => {
                    setCheckout(e.target.value)
                    setErrors((x) => ({ ...x, checkout: undefined }))
                  }}
                  aria-invalid={!!errors.checkout}
                  aria-describedby={errors.checkout ? `${id}-checkout-err` : undefined}
                  className="field-input pl-10"
                />
              </div>
              {err('checkout')}
            </div>

            <div>
              <span id={`${id}-guests-label`} className="field-label">
                Huéspedes
              </span>
              <div className="flex items-center rounded-lg border border-sand-deep bg-white" role="group" aria-labelledby={`${id}-guests-label`}>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  disabled={guests <= 1}
                  className="grid size-[3.125rem] place-items-center text-forest transition hover:text-terracotta-deep disabled:text-stone/40"
                  aria-label="Quitar un huésped"
                >
                  <Minus className="size-4" />
                </button>
                <div className="flex flex-1 items-center justify-center gap-2">
                  <Users className="size-4 text-stone" aria-hidden />
                  <input
                    id={`${id}-guests`}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={max}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    aria-labelledby={`${id}-guests-label`}
                    aria-invalid={!!errors.guests}
                    className="w-8 bg-transparent text-center font-semibold tabular-nums text-ink [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(max, g + 1))}
                  disabled={guests >= max}
                  className="grid size-[3.125rem] place-items-center text-forest transition hover:text-terracotta-deep disabled:text-stone/40"
                  aria-label="Agregar un huésped"
                >
                  <Plus className="size-4" />
                </button>
              </div>
              {err('guests')}
            </div>

            {rooms.length > 0 && (
              <div>
                <label htmlFor={`${id}-room`} className="field-label">
                  Tipo de habitación
                </label>
                <select id={`${id}-room`} value={roomType} onChange={(e) => setRoomType(e.target.value)} className="field-input">
                  <option value="">Sin preferencia</option>
                  {rooms.map((r) => (
                    <option key={r.id} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="sm:col-span-2 lg:col-span-1 lg:pt-[1.6875rem]">
              <Button type="submit" variant="whatsapp" className="w-full whitespace-nowrap !py-[0.9375rem]">
                <WhatsAppIcon className="size-[1.15rem]" /> CONSULTAR DISPONIBILIDAD
              </Button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-start gap-x-6 gap-y-2 border-t border-sand pt-4 text-[0.8125rem] text-stone-deep" aria-live="polite">
            <Info className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden />
            <p className="flex-1">
              {notice || 'Tu consulta llega por WhatsApp al equipo del hotel, que te confirma disponibilidad y tarifa.'}{' '}
              {waLink && (
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1f7a4d] underline underline-offset-2">
                  Abrir WhatsApp
                </a>
              )}
            </p>
            <a href={phoneUrl()} className="shrink-0 font-semibold text-forest hover:text-terracotta-deep">
              ¿Prefieres llamar? {hotel.contact.phoneDisplay}
            </a>
          </div>
        </form>
      </div>
    </section>
  )
}
