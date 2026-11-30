import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { hotel, routes } from '../config/hotel'
import { Footer } from '../components/layout/Footer'
import { Logo } from '../components/ui/Logo'
import { Pending } from '../components/ui/Pending'
import { emailUrl, fullAddress, hasEmail } from '../lib/channels'

/** Dato del responsable: muestra el valor configurado o una marca de pendiente. */
const V = ({ value, label }: { value: string; label: string }) =>
  value ? <strong className="font-semibold text-forest">{value}</strong> : <Pending>{`${label} pendiente`}</Pending>

export function LegalPage({ page }: { page: 'privacy' | 'data' }) {
  const isData = page === 'data'
  return (
    <>
      <header className="border-b border-forest/10 bg-ivory py-4">
        <div className="container-hotel flex items-center justify-between gap-4">
          <a href={routes.home} aria-label={`${hotel.name}, volver al inicio`}>
            <Logo />
          </a>
          <a href={routes.home} className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta-deep">
            <ArrowLeft className="size-4" aria-hidden /> Volver al sitio
          </a>
        </div>
      </header>
      <main className="container-hotel py-16 sm:py-24">
        <article className="mx-auto max-w-[68ch]">
          <h1 className="text-4xl text-forest sm:text-5xl">{isData ? 'Política de tratamiento de datos personales' : 'Política de privacidad'}</h1>
          <p className="mt-4 text-sm text-stone-deep">
            {hotel.name} · {fullAddress()} · Vigente desde: <V value={hotel.legal.policyDate} label="Fecha" />
          </p>
          <div className="mt-12 space-y-10 text-stone-deep [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-forest [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-4 [&_ul]:mt-3 [&_ul]:space-y-1.5">
            {isData ? <DataPolicy /> : <Privacy />}
          </div>
          <p className="mt-16 rounded-xl bg-sand/60 p-5 text-sm text-stone-deep">
            Texto base preparado para el sitio web. Debe ser revisado y aprobado por la administración del hotel y su asesor legal antes de su publicación definitiva.
          </p>
        </article>
      </main>
      <Footer base={routes.home} />
    </>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function Responsible() {
  return (
    <ul>
      <li>Razón social: <V value={hotel.legal.companyName} label="Razón social" /></li>
      <li>NIT: <V value={hotel.legal.nit} label="NIT" /></li>
      <li>Nombre comercial: {hotel.name}</li>
      <li>Dirección: {fullAddress()}</li>
      <li>Correo para asuntos de datos personales: <V value={hotel.legal.dataEmail} label="Correo" /></li>
    </ul>
  )
}

function Privacy() {
  return (
    <>
      <Section title="1. Quiénes somos">
        <p>Este sitio web pertenece a {hotel.name}, establecimiento de alojamiento ubicado en Paipa, Boyacá, Colombia, con Registro Nacional de Turismo {hotel.rnt}.</p>
        <Responsible />
      </Section>
      <Section title="2. Qué datos recogemos">
        <p>Solo recogemos los datos que tú nos entregas voluntariamente en los formularios del sitio: nombre, correo electrónico, teléfono, fechas de estadía, número de huéspedes y el mensaje que escribas.</p>
        <p>El sitio no usa cookies propias de seguimiento ni publicidad. El mapa de ubicación lo provee Google Maps, que puede usar sus propias cookies conforme a la política de privacidad de Google.</p>
      </Section>
      <Section title="3. Para qué usamos tus datos">
        <ul>
          <li>Responder tus consultas de disponibilidad, tarifas y servicios.</li>
          <li>Gestionar la reserva que decidas confirmar con el hotel.</li>
          <li>Contactarte en relación con tu solicitud.</li>
        </ul>
        <p>No vendemos ni cedemos tus datos a terceros con fines comerciales.</p>
      </Section>
      <Section title="4. Canales externos">
        <p>Si eliges escribirnos por WhatsApp o correo electrónico, la comunicación se rige además por las condiciones de esos servicios. Los enlaces a sitios de terceros, como Google Maps, se abren fuera de este sitio.</p>
      </Section>
      <Section title="5. Conservación y seguridad">
        <p>Conservamos los datos solo durante el tiempo necesario para atender tu solicitud y cumplir las obligaciones legales aplicables. El sitio se sirve mediante conexión cifrada (HTTPS).</p>
      </Section>
      <Section title="6. Tus derechos">
        <p>
          Puedes conocer, actualizar, rectificar o suprimir tus datos, y revocar tu autorización, en los términos de nuestra{' '}
          <a href={routes.dataPolicy} className="font-semibold text-forest underline underline-offset-2">política de tratamiento de datos personales</a>.
        </p>
      </Section>
    </>
  )
}

function DataPolicy() {
  return (
    <>
      <Section title="1. Marco legal">
        <p>Esta política se adopta en cumplimiento de la Ley Estatutaria 1581 de 2012, el Decreto 1377 de 2013 (compilado en el Decreto Único Reglamentario 1074 de 2015) y demás normas que las modifiquen o complementen.</p>
      </Section>
      <Section title="2. Responsable del tratamiento">
        <Responsible />
      </Section>
      <Section title="3. Datos que tratamos y finalidades">
        <p>A través del sitio web tratamos datos de identificación y contacto (nombre, correo, teléfono) y datos de la estadía solicitada (fechas y número de huéspedes), con las siguientes finalidades:</p>
        <ul>
          <li>Atender consultas, solicitudes de disponibilidad y reservas.</li>
          <li>Comunicarnos contigo sobre tu solicitud o estadía.</li>
          <li>Cumplir obligaciones legales propias de los prestadores de servicios turísticos.</li>
        </ul>
        <p>No solicitamos datos sensibles a través del sitio web.</p>
      </Section>
      <Section title="4. Autorización">
        <p>Al marcar la casilla de autorización en los formularios del sitio, otorgas tu consentimiento previo, expreso e informado para el tratamiento de tus datos con las finalidades aquí descritas.</p>
      </Section>
      <Section title="5. Derechos del titular">
        <ul>
          <li>Conocer, actualizar y rectificar tus datos personales.</li>
          <li>Solicitar prueba de la autorización otorgada.</li>
          <li>Ser informado sobre el uso que se ha dado a tus datos.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio.</li>
          <li>Revocar la autorización o solicitar la supresión de tus datos cuando no exista un deber legal de conservarlos.</li>
          <li>Acceder de forma gratuita a tus datos personales.</li>
        </ul>
      </Section>
      <Section title="6. Consultas y reclamos">
        <p>
          Puedes ejercer tus derechos escribiendo a{' '}
          {hotel.legal.dataEmail ? (
            <a href={`mailto:${hotel.legal.dataEmail}`} className="font-semibold text-forest underline underline-offset-2">{hotel.legal.dataEmail}</a>
          ) : hasEmail() ? (
            <a href={emailUrl('Datos personales')} className="font-semibold text-forest underline underline-offset-2">{hotel.contact.email}</a>
          ) : (
            <V value="" label="Correo" />
          )}{' '}
          o presentando tu solicitud por escrito en {fullAddress()}.
        </p>
        <p>Las consultas se atenderán en un plazo máximo de diez (10) días hábiles, prorrogable por cinco (5) días hábiles más. Los reclamos se atenderán en un plazo máximo de quince (15) días hábiles, prorrogable por ocho (8) días hábiles más, conforme a los artículos 14 y 15 de la Ley 1581 de 2012.</p>
      </Section>
      <Section title="7. Vigencia">
        <p>Las bases de datos se conservarán mientras sea necesario para las finalidades descritas y para cumplir las obligaciones legales. Cualquier cambio sustancial de esta política se comunicará a través de este sitio web.</p>
      </Section>
    </>
  )
}
