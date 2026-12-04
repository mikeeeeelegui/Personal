/**
 * ============================================================
 *  CONFIGURACIÓN CENTRAL DEL SITIO
 *  Edita este archivo para personalizar la web sin tocar componentes.
 *  Otros archivos editables:
 *    - src/data/tours.ts         -> tours, precios, textos
 *    - src/data/images.ts        -> fotografías
 *    - src/data/testimonials.ts  -> testimonios reales
 * ============================================================
 */

/** Número de WhatsApp en formato internacional, solo dígitos (sin + ni espacios). Ej: "573001234567". */
export const WHATSAPP_NUMBER = '573003471075' // <-- PLACEHOLDER: reemplazar por el número real

export const site = {
  /** Nombre de la agencia. (Dato de ejemplo: confirmar con el cliente.) */
  name: 'Mundo Artes Tours',
  shortName: 'Mundo Artes',
  tagline: 'Experiencias en Cartagena de Indias',
  description:
    'Tours y experiencias en Cartagena de Indias: Islas del Rosario, Playa Blanca y Barú, city tour, Getsemaní y paseos al atardecer. Cotiza por WhatsApp.',
  descriptionEn:
    'Tours and experiences in Cartagena de Indias: Rosario Islands, Playa Blanca and Barú, city tour, Getsemaní and sunset cruises. Get a quote on WhatsApp.',

  descriptionFr:
    'Tours et expériences à Carthagène des Indes : îles du Rosario, Playa Blanca et Barú, city tour, Getsemaní et croisières au coucher du soleil. Demandez un devis sur WhatsApp.',

  /** URL pública del sitio (opcional). Activa sitemap, canonical y og:image absolutos. Mejor definirla con SITE_URL al compilar. */
  siteUrl: '',

  /** Ruta de un logo propio (SVG/PNG) dentro de /public, p. ej. "logo.svg". Vacío = usa el monograma incluido. */
  logoFile: 'logo.png',

  whatsapp: {
    number: WHATSAPP_NUMBER,
    /** Mensaje del botón flotante y de los botones sin tour específico. */
    defaultMessage: 'Hola, quiero información sobre las experiencias en Cartagena.',
    defaultMessageEn: 'Hi, I would like information about the experiences in Cartagena.',
    defaultMessageFr: 'Bonjour, je souhaite des informations sur les expériences à Carthagène.',
  },

  /** Deja en blanco ('') lo que aún no exista: el sitio no mostrará ese dato. */
  contact: {
    instagram: '', // URL completa, p. ej. "https://instagram.com/tu_agencia"
    email: '', // p. ej. "reservas@tuagencia.com"
    phone: '', // texto visible, p. ej. "+57 300 000 0000"
    address: '', // dirección física, si aplica
    locationLabel: 'Cartagena de Indias, Colombia',
  },

  /** Paleta de marca (se aplica como variables CSS). */
  colors: {
    abyss: '#3B2208', // marrón profundo (texto)
    ocean: '#6B3F08', // marrón del logo
    turq: '#F9A800', // dorado del logo
    sand: '#F5F9FD', // blanco azulado muy claro
    coral: '#0B6BC9', // azul del logo
    sun: '#FFB52E', // amarillo cálido (sol)
    navy: '#0A2F57', // azul profundo (menú, secciones oscuras)
  },

  nav: [
    { label: 'Inicio', en: 'Home', to: '/#inicio', id: 'inicio' },
    { label: 'Tours', en: 'Tours', to: '/#experiencias', id: 'experiencias' },
    { label: 'Destinos', en: 'Destinations', to: '/#destinos', id: 'destinos' },
    { label: 'Contacto', en: 'Contact', to: '/#contacto', id: 'contacto' },
    { label: 'Nosotros', en: 'About us', to: '/#nosotros', id: 'nosotros' },
  ],
} as const

export type Site = typeof site
