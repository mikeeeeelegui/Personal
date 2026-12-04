/** Textos editoriales de la home (español / inglés). */
import { BadgeCheck, Compass, HeartHandshake, MessageCircle, Users, Zap } from 'lucide-react'

export const benefits = [
  { icon: HeartHandshake, title: 'Atención personalizada', en: 'Personal attention', text: 'Hablas con personas, no con formularios fríos.', textEn: 'You talk to real people, not cold forms.' },
  { icon: Compass, title: 'Experiencias seleccionadas', en: 'Hand-picked experiences', text: 'Planes pensados para disfrutar Cartagena de verdad.', textEn: 'Plans designed to truly enjoy Cartagena.' },
  { icon: BadgeCheck, title: 'Acompañamiento', en: 'Support all the way', text: 'Te guiamos desde la primera consulta hasta tu viaje.', textEn: 'We guide you from your first question to your trip.' },
  { icon: Zap, title: 'Cotizar es fácil', en: 'Quoting is easy', text: 'Eliges, completas tres datos y listo.', textEn: 'Pick, fill in three details and you are done.' },
  { icon: Users, title: 'Para cada viajero', en: 'For every traveler', text: 'Parejas, familias y grupos de amigos.', textEn: 'Couples, families and groups of friends.' },
  { icon: MessageCircle, title: 'Directo por WhatsApp', en: 'Straight on WhatsApp', text: 'Respuestas ágiles, sin intermediarios.', textEn: 'Quick answers, no middlemen.' },
]

export const destinationTags = [
  ['Ciudad amurallada', 'Walled city'],
  ['Arquitectura colonial', 'Colonial architecture'],
  ['Calles coloridas', 'Colorful streets'],
  ['Mar Caribe', 'Caribbean Sea'],
  ['Islas', 'Islands'],
  ['Atardeceres', 'Sunsets'],
  ['Cultura', 'Culture'],
  ['Gastronomía', 'Gastronomy'],
  ['Experiencias locales', 'Local experiences'],
] as const

export const steps = [
  { n: '01', title: 'Elige tu experiencia', en: 'Choose your experience', text: 'Explora los tours y quédate con el que más te inspire.', textEn: 'Browse the tours and pick the one that inspires you most.' },
  { n: '02', title: 'Cuéntanos tu plan', en: 'Tell us your plan', text: 'Fecha aproximada, personas y preferencias.', textEn: 'Approximate date, people and preferences.' },
  { n: '03', title: 'Recibe tu cotización', en: 'Get your quote', text: 'Te escribimos por WhatsApp con disponibilidad y precio.', textEn: 'We message you on WhatsApp with availability and price.' },
]

export const faqs = [
  { q: '¿Cómo cotizo o reservo?', qEn: 'How do I get a quote or book?', a: 'Elige un plan, indica fecha aproximada y número de personas y pulsa "Solicitar cotización por WhatsApp". Se abre una conversación con el mensaje ya redactado. Es una solicitud de cotización: la agencia te confirma disponibilidad, precio y condiciones.', aEn: 'Pick a plan, enter an approximate date and the number of people and press "Request a quote on WhatsApp". A chat opens with the message already written. It is a quote request: the agency confirms availability, price and conditions.' },
  { q: '¿Por qué no veo precios?', qEn: 'Why are there no prices?', a: 'Los valores dependen de la fecha, del número de personas y del plan. Los confirmamos directamente por WhatsApp para que recibas información vigente.', aEn: 'Rates depend on the date, the number of people and the plan. We confirm them directly on WhatsApp so you get up-to-date information.' },
  { q: '¿Puedo cotizar varios planes a la vez?', qEn: 'Can I quote several plans at once?', a: 'Sí. Usa el icono de marcador en cada tarjeta para agregar planes a "Mi selección" y envía una sola solicitud con todos.', aEn: 'Yes. Use the bookmark icon on each card to add plans to "My selection" and send a single request with all of them.' },
  { q: '¿Qué significa "impuesto de puerto" o "impuesto de muelle"?', qEn: 'What do "port tax" and "pier tax" mean?', a: 'Varios planes lo listan en "No incluye" y algunos lo indican como obligatorio. Al cotizar te informamos el valor vigente y cómo se paga.', aEn: 'Several plans list it under "Not included" and some mark it as mandatory. When you request a quote we tell you the current amount and how it is paid.' },
  { q: '¿Hay restricciones de edad o condiciones especiales?', qEn: 'Are there age limits or special conditions?', a: 'Algunos lugares tienen normas propias (por ejemplo, ciertos beach clubs no admiten menores). Cuando existen, aparecen como nota en la ficha del plan.', aEn: 'Some venues have their own rules (for example, certain beach clubs do not admit minors). When they apply, they appear as a note on the plan page.' },
  { q: '¿Qué incluye cada plan exactamente?', qEn: 'What exactly does each plan include?', a: 'Cada ficha lista lo que incluye y lo que no incluye, tal como está en nuestro catálogo de servicios. Si algo no está descrito en el plan, no está incluido.', aEn: 'Each page lists what is and is not included, exactly as in our service catalog. If something is not described in the plan, it is not included.' },
]
