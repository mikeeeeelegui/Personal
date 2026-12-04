import { useLang } from '../i18n'
const names = [
  'Bora Bora', 'Pao Pao', 'Isla del Encanto', 'Islabela', 'Cholón', 'Playa Blanca', 'Isla del Sol', 'Mangata',
  'Cocoa Beach', 'Sabai', 'Kairo', 'Ibbiza', 'Coralina Island', 'Capri', 'Fénix Beach', 'Isla del Pirata',
  'Rosario Beach', 'Palmarito Beach', 'Mantas Beach', 'Playa Tranquila',
]

/** Cinta con los destinos (se detiene al pasar el cursor; estática con "reducir movimiento"). */
export function Marquee() {
  const { t } = useLang()
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden}>
      {names.map((n) => (
        <li key={n} className="flex items-center gap-10 whitespace-nowrap font-script text-4xl text-sand/95 sm:text-5xl">
          {n}
          <span className="h-1.5 w-1.5 rounded-full bg-sun" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="group relative overflow-hidden bg-ocean py-6" aria-label={t('Destinos que visitamos', 'Destinations we visit')}>
      <div className="flex w-max motion-safe:animate-marquee motion-safe:group-hover:[animation-play-state:paused]">
        {row()}
        {row(true)}
      </div>
    </div>
  )
}
