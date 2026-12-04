import { useId, useMemo, useRef, useState, type FormEvent } from 'react'
import { Minus, Plus, ShieldCheck } from 'lucide-react'
import { tours, type Tour } from '../data/tours'
import { buildQuoteMessage, buildWhatsAppUrl, isWhatsAppConfigured } from '../utils/whatsapp'
import { cn } from '../utils/cn'
import { WhatsAppIcon } from './Icons'
import { useLang } from '../i18n'
import { localizeTour } from '../i18n/localize.ts'

interface Props {
  /** Si se indica, el tour queda fijo (página de detalle). Si no, se muestra un selector. */
  tour?: Tour
  /** Varios tours fijos (Mi selección). */
  tours?: Tour[]
  className?: string
  dark?: boolean
}

type Errors = Partial<Record<'tour' | 'date' | 'adults' | 'children', string>>

const todayIso = () => {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

function Stepper({
  id,
  label,
  hint,
  dec,
  inc,
  value,
  min,
  max,
  onChange,
  error,
}: {
  id: string
  label: string
  hint?: string
  dec: string
  inc: string
  value: number
  min: number
  max: number
  onChange: (n: number) => void
  error?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold">
        {label} {hint && <span className="font-medium text-abyss/55">· {hint}</span>}
      </label>
      <div className="flex items-center justify-between rounded-2xl border border-abyss/15 bg-white px-2 focus-within:border-ocean focus-within:ring-2 focus-within:ring-turq/40">
        <button
          type="button"
          aria-label={`${dec} ${label.toLowerCase()}`}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="grid h-12 w-12 place-items-center rounded-xl text-ocean transition hover:bg-sand disabled:opacity-30"
        >
          <Minus className="h-4 w-4" />
        </button>
        <input
          id={id}
          inputMode="numeric"
          value={value}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          onChange={(e) => {
            const n = parseInt(e.target.value.replace(/\D/g, ''), 10)
            onChange(Number.isNaN(n) ? min : Math.min(max, Math.max(min, n)))
          }}
          className="w-14 bg-transparent text-center text-lg font-extrabold outline-none"
        />
        <button
          type="button"
          aria-label={`${inc} ${label.toLowerCase()}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="grid h-12 w-12 place-items-center rounded-xl text-ocean transition hover:bg-sand disabled:opacity-30"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs font-semibold text-[#c2361f]">
          {error}
        </p>
      )}
    </div>
  )
}

export function QuoteForm({ tour: fixedTour, tours: fixedList, className, dark }: Props) {
  const uid = useId()
  const { lang, t } = useLang()
  const [slug, setSlug] = useState(fixedTour?.slug ?? '')
  const [date, setDate] = useState('')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [comments, setComments] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [sentUrl, setSentUrl] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const chosen = (fixedList ?? (fixedTour ? [fixedTour] : tours.filter((x) => x.slug === slug))).map((x) => localizeTour(x, lang))
  const isFixed = Boolean(fixedTour || fixedList)
  const min = useMemo(todayIso, [])
  const inputBase =
    'w-full rounded-2xl border border-abyss/15 bg-white px-4 py-3.5 text-[0.95rem] text-abyss outline-none transition placeholder:text-abyss/40 focus:border-ocean focus:ring-2 focus:ring-turq/40'

  function validate(): Errors {
    const e: Errors = {}
    if (!chosen.length) e.tour = isFixed ? t('Agrega al menos una experiencia a tu selección.', 'Add at least one experience to your selection.') : t('Elige la experiencia que te interesa.', 'Choose the experience you are interested in.')
    if (!date) e.date = t('Indica una fecha aproximada.', 'Enter an approximate date.')
    else if (date < min) e.date = t('La fecha no puede ser anterior a hoy.', 'The date cannot be earlier than today.')
    if (adults < 1) e.adults = t('Debe viajar al menos un adulto.', 'At least one adult must travel.')
    return e
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    setSentUrl(null)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      })
      return
    }
    const message = buildQuoteMessage({
      tourTitles: chosen.map((x) => x.title),
      date,
      adults,
      children,
      comments,
    }, lang)
    const url = buildWhatsAppUrl(message)
    setSentUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const errCls = 'mt-1.5 text-xs font-semibold text-[#c2361f]'

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-label={t('Solicitar cotización por WhatsApp', 'Request a quote on WhatsApp')}
      className={cn('rounded-[28px] bg-white/90 p-6 text-abyss shadow-[0_40px_80px_-40px_rgba(59,34,8,.55)] ring-1 ring-abyss/10 sm:p-8', dark && 'bg-sand', className)}
    >
      <div className="mb-6">
        <h3 className="font-display text-3xl font-semibold leading-tight">{t('Solicita tu cotización', 'Request your quote')}</h3>
        <p className="mt-1.5 text-sm text-abyss/65">
          {t('Completa los datos y te llevamos a WhatsApp con el mensaje listo para enviar.', 'Fill in the details and we take you to WhatsApp with the message ready to send.')}
        </p>
      </div>

      <div className="grid gap-5">
        {isFixed ? (
          <div>
            <p className="mb-2 text-sm font-bold">{chosen.length > 1 ? `${t('Experiencias', 'Experiences')} (${chosen.length})` : t('Experiencia', 'Experience')}</p>
            {chosen.length ? (
              <ul className="space-y-1.5 rounded-2xl bg-sand px-4 py-3.5 text-[0.92rem] font-semibold">
                {chosen.map((x) => (
                  <li key={x.slug}>{x.title}</li>
                ))}
              </ul>
            ) : (
              <p role="alert" aria-invalid="true" tabIndex={-1} className="rounded-2xl bg-sand px-4 py-3.5 text-sm text-abyss/70">
                {t('Aún no has agregado experiencias.', 'You have not added any experiences yet.')}
              </p>
            )}
            {errors.tour && <p role="alert" className="mt-1.5 text-xs font-semibold text-[#c2361f]">{errors.tour}</p>}
          </div>
        ) : (
          <div>
            <label htmlFor={`${uid}-tour`} className="mb-2 block text-sm font-bold">
              {t('Experiencia de interés', 'Experience of interest')}
            </label>
            <select
              id={`${uid}-tour`}
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value)
              }}
              aria-invalid={!!errors.tour}
              aria-describedby={errors.tour ? `${uid}-tour-err` : undefined}
              className={inputBase}
            >
              <option value="">{t('Selecciona una experiencia…', 'Select an experience…')}</option>
              {tours.map((x) => (
                <option key={x.slug} value={x.slug}>
                  {localizeTour(x, lang).title}
                </option>
              ))}
            </select>
            {errors.tour && (
              <p id={`${uid}-tour-err`} role="alert" className={errCls}>
                {errors.tour}
              </p>
            )}
          </div>
        )}

        <div>
          <label htmlFor={`${uid}-date`} className="mb-2 block text-sm font-bold">
            {t('Fecha aproximada', 'Approximate date')}
          </label>
          <div>
            <input
              id={`${uid}-date`}
              type="date"
              min={min}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-invalid={!!errors.date}
              aria-describedby={errors.date ? `${uid}-date-err` : undefined}
              className={inputBase}
            />
          </div>
          {errors.date && (
            <p id={`${uid}-date-err`} role="alert" className={errCls}>
              {errors.date}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Stepper id={`${uid}-adults`} label={t('Adultos', 'Adults')} dec={t('Disminuir', 'Decrease')} inc={t('Aumentar', 'Increase')} value={adults} min={0} max={30} onChange={setAdults} error={errors.adults} />
          <Stepper id={`${uid}-children`} label={t('Niños', 'Children')} hint={t('si aplica', 'if any')} dec={t('Disminuir', 'Decrease')} inc={t('Aumentar', 'Increase')} value={children} min={0} max={30} onChange={setChildren} />
        </div>


        <div>
          <label htmlFor={`${uid}-comments`} className="mb-2 block text-sm font-bold">
            {t('Comentarios adicionales', 'Additional comments')} <span className="font-medium text-abyss/55">· {t('opcional', 'optional')}</span>
          </label>
          <textarea
            id={`${uid}-comments`}
            rows={3}
            maxLength={500}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder={t('Celebraciones, preferencias, dudas…', 'Celebrations, preferences, questions…')}
            className={cn(inputBase, 'resize-none')}
          />
        </div>

        <button type="submit" className="btn-wa w-full !min-h-[56px] text-[0.95rem]">
          <WhatsAppIcon className="h-5 w-5" /> {t('Solicitar cotización por WhatsApp', 'Request a quote on WhatsApp')}
        </button>

        <p className="flex items-start gap-2 text-xs leading-relaxed text-abyss/60">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ocean" aria-hidden="true" />
          {t('Esto es una solicitud de cotización, no una reserva. La agencia te confirmará disponibilidad, precio y condiciones por WhatsApp.', 'This is a quote request, not a booking. The agency will confirm availability, price and conditions on WhatsApp.')}
        </p>

        {import.meta.env.DEV && !isWhatsAppConfigured() && (
          <p className="rounded-xl bg-coral/15 px-3 py-2 text-xs font-semibold text-abyss">
            Modo demo: configura WHATSAPP_NUMBER en src/config/site.ts. Mientras tanto WhatsApp abre sin destinatario.
          </p>
        )}

        {sentUrl && (
          <div role="status" aria-live="polite" className="rounded-2xl border border-turq/50 bg-turq/10 p-4 text-sm">
            <p className="font-bold">{t('Abrimos WhatsApp con tu solicitud.', 'We opened WhatsApp with your request.')}</p>
            <p className="mt-1 text-abyss/70">{t('Envía el mensaje para que podamos responderte. Si no se abrió,', 'Send the message so we can reply. If it did not open,')}{' '}
              <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-ocean underline underline-offset-2">
                {t('haz clic aquí', 'click here')}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  )
}
