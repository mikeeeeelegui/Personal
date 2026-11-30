import { hotel, routes } from '../../config/hotel'
import { emailUrl, fullAddress, hasEmail, hasPhone, hasWhatsApp, mapsPlaceUrl, phoneUrl, whatsappUrl } from '../../lib/channels'
import { Logo } from '../ui/Logo'
import { Pending } from '../ui/Pending'
import { FacebookIcon, InstagramIcon } from '../ui/SocialIcon'
import { navItems } from './nav'

/** `base` antepone "/" a los anclajes cuando el pie se usa en páginas internas. */
export function Footer({ base = '' }: { base?: string }) {
  const year = new Date().getFullYear()
  const socials = [
    hotel.social.instagram && { href: hotel.social.instagram, label: 'Instagram', Icon: InstagramIcon },
    hotel.social.facebook && { href: hotel.social.facebook, label: 'Facebook', Icon: FacebookIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof InstagramIcon }[]

  const extraLinks = [
    { id: 'galeria', label: 'Galería' },
    { id: 'ubicacion', label: 'Ubicación' },
    { id: 'preguntas', label: 'Preguntas frecuentes' },
  ]

  return (
    <footer className="topo-lines bg-forest-deep text-ivory/80">
      <div className="container-hotel grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-4">
          <a href={`${base}#inicio`} aria-label={`${hotel.name}, inicio`}>
            <Logo tone="light" size="lg" />
          </a>
          <p className="mt-6 max-w-[36ch] text-[0.9375rem] leading-relaxed text-ivory/70">{hotel.shortDescription}</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${hotel.name} en ${label}`} className="grid size-10 place-items-center rounded-full border border-ivory/20 transition hover:bg-ivory hover:text-forest">
                    <Icon className="size-[1.1rem]" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Navegación del pie de página" className="lg:col-span-2">
          <h2 className="font-sans text-sm font-bold tracking-normal text-ivory">Navegación</h2>
          <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
            {[...navItems.slice(1), ...extraLinks].map((n) => (
              <li key={n.id}>
                <a href={`${base}#${n.id}`} className="transition hover:text-ivory">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-sm font-bold tracking-normal text-ivory">Servicios</h2>
          <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
            {hotel.services.map((s) => (
              <li key={s.id}>{s.id === 'lavanderia' ? 'Lavandería (costo adicional)' : s.title}</li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-sm font-bold tracking-normal text-ivory">Contacto</h2>
          <address className="mt-5 space-y-3 text-[0.9375rem] not-italic">
            <a href={mapsPlaceUrl()} target="_blank" rel="noopener noreferrer" className="block transition hover:text-ivory">{fullAddress()}</a>
            {hasPhone() ? <a href={phoneUrl()} className="block hover:text-ivory">Tel. y WhatsApp {hotel.contact.phoneDisplay}</a> : <span className="flex items-center gap-2">Teléfono <Pending light /></span>}
            {hasWhatsApp() && <a href={whatsappUrl('Hola, Hotel Tuvalú. Quisiera hacer una reserva.')} target="_blank" rel="noopener noreferrer" className="block font-semibold text-ivory hover:underline">Reservas por WhatsApp</a>}
            {hasEmail() && <a href={emailUrl()} className="block break-all hover:text-ivory">{hotel.contact.email}</a>}
          </address>
          <p className="mt-6 inline-block rounded-md border border-ivory/20 px-3 py-1.5 text-sm">
            Registro Nacional de Turismo <strong className="font-semibold text-ivory">{hotel.rnt}</strong>
          </p>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-hotel flex flex-col gap-4 py-6 text-[0.8125rem] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {hotel.name}, Paipa, Boyacá. Todos los derechos reservados.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><a href={routes.privacy} className="hover:text-ivory">Política de privacidad</a></li>
            <li><a href={routes.dataPolicy} className="hover:text-ivory">Tratamiento de datos personales</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
