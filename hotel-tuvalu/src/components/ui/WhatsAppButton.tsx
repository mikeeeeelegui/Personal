import type { ReactNode } from 'react'
import { whatsappUrl } from '../../lib/channels'
import { ButtonLink } from './Button'
import { WhatsAppIcon } from './SocialIcon'

type Props = {
  /** Mensaje que llega redactado al chat del hotel. */
  message: string
  children?: ReactNode
  variant?: 'whatsapp' | 'primary' | 'forest' | 'outline' | 'outline-light'
  className?: string
}

/** Botón que abre WhatsApp con el mensaje ya escrito para el hotel. */
export function WhatsAppButton({ message, children = 'RESERVAR POR WHATSAPP', variant = 'whatsapp', className = '' }: Props) {
  return (
    <ButtonLink href={whatsappUrl(message)} variant={variant} className={className} aria-label={`${typeof children === 'string' ? children.toLowerCase() : 'WhatsApp'} (se abre WhatsApp)`}>
      <WhatsAppIcon className="size-[1.15rem]" />
      {children}
    </ButtonLink>
  )
}

/** Mensajes base por sección. */
export const waMsg = {
  general: 'Hola, Hotel Tuvalú. Quisiera consultar disponibilidad para hospedarme en Paipa.',
  room: (name: string) => `Hola, Hotel Tuvalú. Quisiera saber si tienen disponible la ${name.toLowerCase()} y su tarifa.`,
  rooms: 'Hola, Hotel Tuvalú. Quisiera conocer los tipos de habitación y sus tarifas.',
  services: 'Hola, Hotel Tuvalú. Tengo una pregunta sobre los servicios del hotel.',
  restaurant: 'Hola, Hotel Tuvalú. Quisiera información sobre el restaurante y el desayuno.',
  paipa: 'Hola, Hotel Tuvalú. Quiero visitar Paipa y conocer las termales. ¿Tienen disponibilidad?',
  location: 'Hola, Hotel Tuvalú. ¿Me pueden indicar cómo llegar al hotel?',
  faq: 'Hola, Hotel Tuvalú. Tengo una pregunta.',
  meeting: 'Hola, Hotel Tuvalú. Quisiera información sobre la sala de reuniones.',
}
