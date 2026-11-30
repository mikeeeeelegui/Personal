import { Bath, BedDouble, Expand, Users } from 'lucide-react'
import { useState } from 'react'
import { hotel, type Photo as PhotoData, type Room } from '../config/hotel'
import { WhatsAppButton, waMsg } from '../components/ui/WhatsAppButton'
import { Lightbox } from '../components/ui/Lightbox'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

export function Rooms() {
  const [lightbox, setLightbox] = useState<{ photos: PhotoData[]; index: number } | null>(null)
  const gallery = hotel.roomsGallery
  const rooms = hotel.rooms

  return (
    <section id="habitaciones" aria-labelledby="habitaciones-title" className="bg-white py-24 sm:py-32">
      <div className="container-hotel">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="kicker">{hotel.roomCount} habitaciones</p>
            <h2 id="habitaciones-title" className="mt-5 text-[2.35rem] text-forest sm:text-5xl lg:text-[3.6rem]">
              Encuentra el espacio ideal para descansar.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-stone-deep">
              Habitaciones para descansar después de un día recorriendo Paipa. Cuéntanos tus fechas y cuántas personas viajan, y te recomendamos la opción adecuada.
            </p>
          </Reveal>
        </div>

        {/* Galería general de habitaciones (solo si no hay fichas de habitación) */}
        {rooms.length === 0 && (
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(0,15rem))]">
          {gallery.map((p, i) => {
            const layout = [
              'col-span-2 aspect-[4/3] lg:col-span-7 lg:row-span-2 lg:aspect-auto',
              'aspect-[3/4] lg:col-span-2 lg:row-span-1 lg:aspect-auto',
              'aspect-[3/4] lg:col-span-3 lg:row-span-1 lg:aspect-auto',
              'col-span-2 aspect-[16/9] lg:col-span-5 lg:aspect-auto',
            ][i % 4]
            return (
              <Reveal key={i} delay={i * 0.06} className={layout}>
                <GalleryButton photo={p} onOpen={() => setLightbox({ photos: gallery, index: i })} />
              </Reveal>
            )
          })}
        </div>
        )}

        {rooms.length > 0 && (
          <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {rooms.map((room, i) => (
              <Reveal as="li" key={room.id} delay={(i % 2) * 0.1}>
                <RoomCard room={room} onOpen={(index) => setLightbox({ photos: room.photos, index })} />
              </Reveal>
            ))}
          </ul>
        )}

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-forest/15 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-[52ch] text-stone-deep">
            {rooms.length
              ? 'Las tarifas varían según la temporada y el número de huéspedes. Pregúntanos por WhatsApp o al 311 231 0090.'
              : 'Pregúntanos por los tipos de habitación, la capacidad y la tarifa para tus fechas.'}
          </p>
          <WhatsAppButton message={waMsg.rooms}>CONSULTAR HABITACIONES</WhatsAppButton>
        </Reveal>
      </div>

      <Lightbox
        label="Habitaciones"
        photos={lightbox?.photos ?? []}
        index={lightbox?.index ?? null}
        onClose={() => setLightbox(null)}
        onChange={(index) => setLightbox((l) => (l ? { ...l, index } : l))}
      />
    </section>
  )
}

export function GalleryButton({ photo, onOpen, className = '' }: { photo: PhotoData; onOpen: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative block h-full w-full overflow-hidden rounded-[var(--radius-photo)] text-left ${className}`}
      aria-label={`Ampliar: ${photo.alt}`}
    >
      <span className="block h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-hotel)] group-hover:scale-[1.035]">
        <Photo photo={photo} sizes="(min-width:1024px) 50vw, 100vw" />
      </span>
      <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-ivory/90 text-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <Expand className="size-4" aria-hidden />
      </span>
    </button>
  )
}

function RoomCard({ room, onOpen }: { room: Room; onOpen: (i: number) => void }) {
  const cover = room.photos[0]
  return (
    <article>
      {cover && (
        <div className="aspect-[4/3]">
          <GalleryButton photo={cover} onOpen={() => onOpen(0)} />
        </div>
      )}
      <div className="mt-6 flex items-start justify-between gap-6">
        <h3 className="text-3xl text-forest">{room.name}</h3>
        {room.price && <p className="shrink-0 pt-2 text-right text-sm font-semibold text-terracotta-deep">{room.price}</p>}
      </div>
      {room.description && <p className="mt-3 max-w-[46ch] text-stone-deep">{room.description}</p>}
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-deep">
        {room.capacity && (
          <li className="inline-flex items-center gap-2">
            <Users className="size-4 text-moss" aria-hidden /> Hasta {room.capacity} {room.capacity === 1 ? 'persona' : 'personas'}
          </li>
        )}
        {room.beds && (
          <li className="inline-flex items-center gap-2">
            <BedDouble className="size-4 text-moss" aria-hidden /> {room.beds}
          </li>
        )}
        {room.privateBathroom && (
          <li className="inline-flex items-center gap-2">
            <Bath className="size-4 text-moss" aria-hidden /> Baño privado
          </li>
        )}
      </ul>
      {room.amenities.length > 0 && <p className="mt-4 text-stone-deep">{room.amenities.join(' · ')}</p>}
      {room.photos.length > 1 && (
        <button onClick={() => onOpen(0)} className="mt-4 text-sm font-semibold text-forest underline decoration-terracotta/60 underline-offset-4 hover:decoration-terracotta">
          Ver {room.photos.length} fotografías
        </button>
      )}
      <WhatsAppButton message={waMsg.room(room.name)} variant="outline" className="mt-6">
        PREGUNTAR DISPONIBILIDAD
      </WhatsAppButton>
    </article>
  )
}
