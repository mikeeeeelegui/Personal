import { hotel } from '../config/hotel'
import { Accordion } from '../components/ui/Accordion'
import { Reveal } from '../components/ui/Reveal'
import { hasWhatsApp, whatsappUrl } from '../lib/channels'
import { WhatsAppButton, waMsg } from '../components/ui/WhatsAppButton'

/** Respuestas solo con datos confirmados; las pendientes invitan a consultar. */
export function Faq() {
  const items = hotel.faqs.map((f) => {
    let answer = f.answer
    if (f.question.includes('WhatsApp') && !answer && hasWhatsApp())
      answer = 'Sí. Escríbenos por WhatsApp con tus fechas y el número de huéspedes, y te confirmamos disponibilidad.'
    if (f.question.includes('entrada y salida') && !answer && hotel.booking.checkIn && hotel.booking.checkOut)
      answer = `La entrada es a partir de las ${hotel.booking.checkIn} y la salida hasta las ${hotel.booking.checkOut}.`
    return {
      title: f.question,
      content: answer ? (
        <p>{answer}</p>
      ) : (
        <p>
          Esta información te la confirma directamente nuestro equipo.{' '}
          <a href={whatsappUrl(`Hola, Hotel Tuvalú. ${f.question}`)} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline decoration-terracotta/60 underline-offset-4 hover:decoration-terracotta">
            Escríbenos por WhatsApp
          </a>{' '}
          o llama al {hotel.contact.phoneDisplay} y te respondemos.
        </p>
      ),
    }
  })

  return (
    <section id="preguntas" aria-labelledby="preguntas-title" className="py-24 sm:py-32">
      <div className="container-hotel grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="preguntas-title" className="text-[2.35rem] text-forest sm:text-5xl">
              Preguntas frecuentes
            </h2>
            <p className="mt-6 max-w-[38ch] text-stone-deep">Lo que suelen preguntarnos antes de reservar. Si tu duda no está aquí, escríbenos.</p>
            <WhatsAppButton message={waMsg.faq} variant="forest" className="mt-8">
              ESCRIBIR POR WHATSAPP
            </WhatsAppButton>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  )
}
