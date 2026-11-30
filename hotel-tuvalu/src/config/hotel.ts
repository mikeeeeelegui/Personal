/**
 * ============================================================================
 *  HOTEL TUVALÚ · ARCHIVO CENTRAL DE DATOS
 * ============================================================================
 *  Toda la información que puede cambiar vive aquí. Edite este archivo y
 *  vuelva a compilar (`npm run build`) para actualizar el sitio.
 *
 *  REGLA DEL PROYECTO: no se publica nada que la administración no haya
 *  confirmado. Los campos vacíos ("") o `null` se muestran como
 *  "pendiente" o simplemente se ocultan; nunca se rellenan con datos
 *  inventados.
 *
 *  Este archivo no debe importar nada: lo usan tanto la aplicación como
 *  la configuración de compilación (vite.config.ts) para generar el
 *  sitemap, robots.txt y los datos estructurados Schema.org.
 * ============================================================================
 */

/* ----------------------------------------------------------------- Tipos */

export type Photo = {
  /** Ruta dentro de /public, p. ej. "/images/fachada/fachada-principal.jpg". Vacío = espacio reservado. */
  src: string
  /** Versión reducida (~800 px de ancho) para móviles. La genera `npm run images`. Opcional. */
  srcSmall?: string
  /** Texto alternativo descriptivo (SEO y accesibilidad). */
  alt: string
  /** Lo que debe mostrar la fotografía cuando aún no existe (se ve en el espacio reservado). */
  brief: string
  /** Proporción ancho/alto para el mosaico. */
  ratio?: 'landscape' | 'portrait' | 'square' | 'wide'
  /** Crédito o licencia, obligatorio para imágenes de terceros. */
  credit?: string
}

export type GalleryCategory =
  | 'Fachada'
  | 'Recepción y zonas comunes'
  | 'Habitaciones'
  | 'Restaurante'
  | 'Instalaciones'

export type Room = {
  id: string
  name: string
  photos: Photo[]
  /** Número máximo de huéspedes. */
  capacity: number | null
  /** P. ej. "1 cama doble y 1 sencilla". */
  beds: string
  privateBathroom: boolean | null
  amenities: string[]
  /** Solo si el hotel lo proporciona. P. ej. "Desde $000.000 COP por noche". */
  price: string
  /** Frase corta que describe para quién es la habitación. */
  description?: string
}

export type Faq = {
  question: string
  /** `null` = respuesta pendiente: se muestra una invitación a consultar, nunca un dato supuesto. */
  answer: string | null
}

/* -------------------------------------------------------- Datos del hotel */

export const hotel = {
  /** Muestra marcas discretas de "pendiente de confirmación" en espacios vacíos.
   *  Póngalo en `false` cuando todos los datos y fotografías estén listos. */
  showPendingMarkers: false,

  /** Muestra la descripción de la foto en los espacios que aún no tienen fotografía. */
  showPhotoLabels: true,

  name: 'Hotel Tuvalú',
  shortDescription:
    'Hotel en el casco urbano de Paipa, Boyacá, con restaurante, desayuno americano y recepción 24 horas. Una base práctica para descubrir el municipio.',

  /** Datos verificados en el Registro Nacional de Turismo / SITUR Boyacá. */
  rnt: '6864',
  roomCount: 17,
  siteUrl: 'https://www.hoteltuvalu.co',

  address: {
    street: 'Calle 21 #22-15',
    city: 'Paipa',
    region: 'Boyacá',
    country: 'Colombia',
    countryCode: 'CO',
    postalCode: '', // pendiente
  },

  /** Coordenadas de referencia publicadas por SITUR Boyacá. */
  geo: { lat: 5.78178, lng: -73.12066 },

  /* ------------------------------------------------------ Canales de contacto
   * PENDIENTES DE CONFIRMACIÓN. Mientras estén vacíos:
   *  - el botón flotante de WhatsApp no se muestra,
   *  - los formularios explican que el canal aún no está configurado
   *    (nunca simulan un envío exitoso).
   */
  contact: {
    /** Formato para mostrar, p. ej. "+57 300 000 0000". */
    phoneDisplay: '311 231 0090',
    /** Formato para marcar, p. ej. "+573000000000". */
    phoneDial: '+573112310090',
    /** Solo dígitos con indicativo de país, p. ej. "573000000000". */
    whatsapp: '573112310090',
    email: '',
  },

  /** Redes sociales VERIFICADAS. Deje vacío lo que no exista. */
  social: {
    instagram: '',
    facebook: '',
  },

  /* ------------------------------------------------------------- Formularios */
  forms: {
    /**
     * URL que recibe las solicitudes del formulario de contacto por POST (JSON).
     * Compatible con servicios como Formspree, Getform, Basin o un endpoint propio.
     * Si está vacía, el formulario usa WhatsApp y luego correo como alternativa.
     */
    contactEndpoint: '',
  },

  /* ------------------------------------------------------------- Reservas */
  booking: {
    /**
     * Motor de reservas autorizado por el hotel (opcional). Use {checkin},
     * {checkout} y {guests} como marcadores, p. ej.:
     * "https://reservas.ejemplo.com/hotel-tuvalu?in={checkin}&out={checkout}&adults={guests}"
     * Si está vacío, la consulta se envía por WhatsApp o al formulario de contacto.
     */
    engineUrl: '',
    maxGuests: 10,
    /** Horarios de entrada y salida. Vacío = pendiente. */
    checkIn: '',
    checkOut: '',
  },

  /* ------------------------------------------------------------ Habitaciones
   * Sin categorías confirmadas: la lista está vacía y el sitio muestra una
   * galería general con un botón de consulta. Ejemplo de ficha:
   *
   * {
   *   id: 'doble',
   *   name: 'Habitación doble',
   *   photos: [{ src: '/images/habitaciones/doble-1.jpg', alt: '…', brief: '…' }],
   *   capacity: 2,
   *   beds: '1 cama doble',
   *   privateBathroom: true,
   *   amenities: ['Televisor', 'Wi-Fi'],
   *   price: '',
   * }
   */
  rooms: [
    {
      id: 'sencilla',
      name: 'Habitación sencilla',
      photos: [{ src: '', alt: 'Habitación sencilla del Hotel Tuvalú en Paipa', brief: 'Habitación sencilla', ratio: 'landscape' }],
      capacity: 1,
      beds: '',
      privateBathroom: null,
      amenities: [],
      price: '',
      description: 'Para quien viaja solo, por trabajo o por turismo.',
    },
    {
      id: 'doble',
      name: 'Habitación doble',
      photos: [{ src: '', alt: 'Habitación doble del Hotel Tuvalú en Paipa', brief: 'Habitación doble', ratio: 'landscape' }],
      capacity: 2,
      beds: '',
      privateBathroom: null,
      amenities: [],
      price: '',
      description: 'Para parejas o dos personas que viajan juntas.',
    },
    {
      id: 'triple',
      name: 'Habitación triple',
      photos: [{ src: '', alt: 'Habitación triple del Hotel Tuvalú en Paipa', brief: 'Habitación triple', ratio: 'landscape' }],
      capacity: 3,
      beds: '',
      privateBathroom: null,
      amenities: [],
      price: '',
      description: 'Espacio para tres huéspedes, ideal para amigos o familia.',
    },
    {
      id: 'familiar',
      name: 'Habitación familiar',
      photos: [{ src: '', alt: 'Habitación familiar del Hotel Tuvalú en Paipa', brief: 'Habitación familiar', ratio: 'landscape' }],
      capacity: 4,
      beds: '',
      privateBathroom: null,
      amenities: [],
      price: '',
      description: 'Para familias que quieren descansar juntas durante su visita a Paipa.',
    },
  ] as Room[],

  roomsGallery: [
    { src: '', alt: 'Habitación del Hotel Tuvalú en Paipa', brief: 'Habitación: vista general con la cama y la luz natural', ratio: 'landscape' },
    { src: '', alt: 'Detalle de la cama en una habitación del Hotel Tuvalú', brief: 'Habitación: detalle de cama y lencería', ratio: 'portrait' },
    { src: '', alt: 'Baño de una habitación del Hotel Tuvalú', brief: 'Habitación: baño', ratio: 'portrait' },
    { src: '', alt: 'Segunda habitación del Hotel Tuvalú', brief: 'Habitación: otra categoría o vista distinta', ratio: 'landscape' },
  ] as Photo[],

  /* ------------------------------------------------------------- Servicios
   * Solo servicios verificados. `note` aclara condiciones confirmadas.
   * Los portales de alojamiento mencionan Wi-Fi y parqueadero gratuitos; no se
   * publica la gratuidad hasta que la administración lo confirme (campo `free`).
   */
  services: [
    { id: 'restaurante', icon: 'restaurant', title: 'Restaurante', description: 'Restaurante propio dentro del hotel.', free: null },
    { id: 'desayuno', icon: 'breakfast', title: 'Desayuno', description: 'Servicio de desayuno americano.', free: null },
    { id: 'wifi', icon: 'wifi', title: 'Wi-Fi', description: 'Conexión inalámbrica a internet en el hotel.', free: null },
    { id: 'parqueadero', icon: 'parking', title: 'Parqueadero', description: 'Parqueadero disponible en el hotel.', free: null },
    { id: 'recepcion', icon: 'reception', title: 'Recepción 24 horas', description: 'Atención en recepción a cualquier hora del día.', free: null },
    { id: 'room-service', icon: 'roomService', title: 'Servicio a la habitación', description: 'Pide a la habitación durante tu estadía.', free: null },
    { id: 'reuniones', icon: 'meeting', title: 'Sala de reuniones', description: 'Un espacio para reuniones y encuentros de trabajo.', free: null },
    { id: 'accesibilidad', icon: 'accessibility', title: 'Accesibilidad', description: 'Instalaciones accesibles para personas con movilidad reducida.', free: null },
    { id: 'lavanderia', icon: 'laundry', title: 'Lavandería', description: 'Servicio de lavandería con costo adicional.', free: false },
  ] as { id: string; icon: string; title: string; description: string; free: boolean | null }[],

  /** Servicio confirmado en portales pero sujeto a disponibilidad y costo. Oculto por defecto. */
  airportTransfer: { show: false, text: 'Transporte al aeropuerto sujeto a disponibilidad y costo.' },

  /* ------------------------------------------------------------ Restaurante */
  restaurant: {
    /** P. ej. "Lunes a domingo, 6:30 a. m. – 10:00 a. m." Vacío = pendiente. */
    breakfastHours: '',
    restaurantHours: '',
    /** Información adicional confirmada (tipo de cocina, menú, etc.). */
    notes: '',
    photos: [
      { src: '', alt: 'Restaurante del Hotel Tuvalú en Paipa', brief: 'Restaurante: vista general del salón', ratio: 'landscape' },
      { src: '', alt: 'Desayuno americano servido en el Hotel Tuvalú', brief: 'Plato: desayuno americano', ratio: 'square' },
      { src: '', alt: 'Plato del restaurante del Hotel Tuvalú', brief: 'Plato del restaurante', ratio: 'square' },
    ] as Photo[],
  },

  /* ------------------------------------------------------------- Fotografía */
  heroPhoto: {
    src: '',
    alt: 'Fachada del Hotel Tuvalú en la Calle 21 de Paipa, Boyacá',
    brief: 'Fachada del hotel, preferiblemente con luz de tarde',
  } as Photo,

  aboutPhoto: {
    src: '',
    alt: 'Instalaciones del Hotel Tuvalú en Paipa',
    brief: 'Recepción o zona común del hotel',
    ratio: 'portrait',
  } as Photo,

  gallery: [
    { category: 'Fachada', src: '', alt: 'Fachada del Hotel Tuvalú', brief: 'Fachada completa', ratio: 'wide' },
    { category: 'Fachada', src: '', alt: 'Entrada del Hotel Tuvalú', brief: 'Entrada principal', ratio: 'portrait' },
    { category: 'Recepción y zonas comunes', src: '', alt: 'Recepción del Hotel Tuvalú', brief: 'Recepción', ratio: 'landscape' },
    { category: 'Recepción y zonas comunes', src: '', alt: 'Zona común del Hotel Tuvalú', brief: 'Sala o zona común', ratio: 'square' },
    { category: 'Habitaciones', src: '', alt: 'Habitación del Hotel Tuvalú', brief: 'Habitación', ratio: 'portrait' },
    { category: 'Habitaciones', src: '', alt: 'Habitación con luz natural en el Hotel Tuvalú', brief: 'Habitación con luz natural', ratio: 'landscape' },
    { category: 'Restaurante', src: '', alt: 'Restaurante del Hotel Tuvalú', brief: 'Restaurante', ratio: 'landscape' },
    { category: 'Restaurante', src: '', alt: 'Mesa servida en el restaurante del Hotel Tuvalú', brief: 'Mesa servida', ratio: 'portrait' },
    { category: 'Instalaciones', src: '', alt: 'Sala de reuniones del Hotel Tuvalú', brief: 'Sala de reuniones', ratio: 'landscape' },
    { category: 'Instalaciones', src: '', alt: 'Parqueadero del Hotel Tuvalú', brief: 'Parqueadero', ratio: 'square' },
  ] as (Photo & { category: GalleryCategory })[],

  /* ---------------------------------------------------------- Descubre Paipa
   * Atractivos del MUNICIPIO, no instalaciones del hotel.
   * Use solo fotografías propias o con licencia y complete `credit`.
   */
  attractions: [
    {
      id: 'termales',
      name: 'Piscinas termales de Paipa',
      description:
        'El gran atractivo del municipio. Sus aguas termominerales calientes se disfrutan en piscinas y centros de bienestar, una experiencia que no te puedes perder en Paipa.',
      location: 'Zona termal de Paipa',
      mapsQuery: 'Piscinas termales Paipa, Boyacá',
      photo: {
        src: '/images/paipa/piscinas-termales.webp',
        srcSmall: '/images/paipa/piscinas-termales-800.webp',
        alt: 'Piscina de aguas termales en Paipa, Boyacá',
        brief: 'Piscinas termales',
        ratio: 'landscape',
        credit: 'Petruss · CC BY-SA 3.0 · Wikimedia Commons',
      } as Photo,
    },
    {
      id: 'lago-sochagota',
      name: 'Lago Sochagota',
      description: 'Un espacio emblemático de Paipa para disfrutar de sus paisajes, caminar a su alrededor y hacer actividades náuticas.',
      location: 'Paipa, Boyacá',
      mapsQuery: 'Lago Sochagota, Paipa, Boyacá',
      photo: {
        src: '/images/paipa/lago-sochagota.webp',
        srcSmall: '/images/paipa/lago-sochagota-800.webp',
        alt: 'Vista del Lago Sochagota con las montañas de Paipa al fondo',
        brief: 'Lago Sochagota',
        ratio: 'landscape',
        credit: 'Dorielladufontaine · CC BY-SA 4.0 · Wikimedia Commons',
      } as Photo,
    },
    {
      id: 'parque-principal',
      name: 'Parque principal',
      description: 'El corazón del pueblo, frente a la iglesia de San Miguel Arcángel. Un buen lugar para caminar, conocer el centro de Paipa y probar sus almojábanas.',
      location: 'Centro de Paipa',
      mapsQuery: 'Parque Principal Jaime Rook, Paipa, Boyacá',
      photo: {
        src: '/images/paipa/parque-principal.webp',
        srcSmall: '/images/paipa/parque-principal-800.webp',
        alt: 'Iglesia de San Miguel Arcángel frente al parque principal de Paipa',
        brief: 'Parque principal',
        ratio: 'landscape',
        credit: 'DJ-NELZON · CC BY-SA 3.0 · Wikimedia Commons',
      } as Photo,
    },
    {
      id: 'pantano-de-vargas',
      name: 'Pantano de Vargas',
      description: 'Un lugar histórico para conocer una parte importante de la historia de Colombia y admirar el monumento a los Lanceros.',
      location: 'Paipa, Boyacá',
      mapsQuery: 'Monumento a los Lanceros, Pantano de Vargas, Paipa',
      photo: {
        src: '/images/paipa/pantano-de-vargas.webp',
        srcSmall: '/images/paipa/pantano-de-vargas-800.webp',
        alt: 'Monumento a los Lanceros en el Pantano de Vargas, Paipa',
        brief: 'Pantano de Vargas',
        ratio: 'landscape',
        credit: 'Jrdelacruz · CC BY-SA 3.0 · Wikimedia Commons',
      } as Photo,
    },
  ],

  /* -------------------------------------------------------------- Preguntas */
  faqs: [
    {
      question: '¿Cómo puedo reservar una habitación?',
      answer:
        'Todas las reservas se hacen por WhatsApp o por teléfono al 311 231 0090. Escríbenos tus fechas y el número de huéspedes, y te confirmamos disponibilidad y tarifa.',
    },
    { question: '¿Dónde está ubicado Hotel Tuvalú?', answer: 'Estamos en la Calle 21 #22-15, en el casco urbano de Paipa, Boyacá.' },
    { question: '¿El hotel cuenta con parqueadero?', answer: 'Sí, el hotel cuenta con parqueadero.' },
    { question: '¿El desayuno está incluido?', answer: null },
    { question: '¿Cuáles son los horarios de entrada y salida?', answer: null },
    { question: '¿El establecimiento admite mascotas?', answer: null },
    { question: '¿El hotel cuenta con Wi-Fi?', answer: 'Sí, el hotel ofrece conexión Wi-Fi.' },
    { question: '¿Cómo puedo consultar las tarifas?', answer: 'Las tarifas dependen de las fechas, el tipo de habitación y el número de huéspedes. Escríbenos por WhatsApp y te compartimos la tarifa vigente.' },
    { question: '¿Puedo realizar una reserva por WhatsApp?', answer: 'Sí. WhatsApp es nuestro canal principal de reservas: escríbenos al 311 231 0090 con tus fechas y te respondemos.' },
    { question: '¿Qué hay para hacer cerca del hotel?', answer: 'Desde el hotel llegas fácilmente a las piscinas termales, al Lago Sochagota, al parque principal y al Pantano de Vargas.' },
  ] as Faq[],

  /* ------------------------------------------------- Responsable de datos
   * Necesario para la política de tratamiento de datos (Ley 1581 de 2012).
   */
  legal: {
    companyName: '', // razón social
    nit: '',
    dataEmail: '', // correo para consultas y reclamos de datos personales
    policyDate: '', // fecha de entrada en vigencia, p. ej. "1 de enero de 2027"
  },
}

/* ------------------------------------------------------------- SEO */

export const seo = {
  title: 'Hotel Tuvalú | Hotel en Paipa, Boyacá · Alojamiento con restaurante',
  description:
    'Hotel Tuvalú, alojamiento en el casco urbano de Paipa, Boyacá: 17 habitaciones, restaurante, desayuno americano, Wi-Fi, parqueadero y recepción 24 horas. Consulta disponibilidad.',
  keywords:
    'hotel en Paipa, hoteles en Paipa Boyacá, Hotel Tuvalú, alojamiento en Paipa, hospedaje en Paipa, habitaciones en Paipa, hotel con restaurante en Paipa, turismo en Paipa',
  ogImage: '/og-image.jpg',
  locale: 'es_CO',
}

/** Rutas públicas del sitio (para sitemap y enlaces). */
export const routes = {
  home: '/',
  privacy: '/politica-de-privacidad/',
  dataPolicy: '/tratamiento-de-datos/',
}
