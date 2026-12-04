/**
 * Testimonios REALES de clientes. Mientras esté vacío, la sección no se muestra.
 * No inventes reseñas, nombres ni calificaciones.
 */
export interface Testimonial {
  name: string
  origin?: string
  quote: string
  tour?: string
}

export const testimonials: Testimonial[] = [
  // {
  //   name: 'Nombre real del cliente',
  //   origin: 'Ciudad, País',
  //   quote: 'Texto real autorizado por el cliente.',
  //   tour: 'Islas del Rosario',
  // },
]
