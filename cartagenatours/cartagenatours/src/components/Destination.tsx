import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getImage } from '../data/images'
import { destinationTags } from '../data/content'
import { SmartImage } from './SmartImage'
import { Reveal } from './Reveal'
import { useLang } from '../i18n'

export function Destination() {
  const { t } = useLang()
  return (
    <section id="destinos" className="bg-[#EEF5FC] py-16 sm:py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl shadow-xl ring-1 ring-abyss/10 lg:max-w-none">
            <SmartImage image={getImage('murallaVista')} width={1400} sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full" imgClassName="motion-safe:animate-kenburns" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow mb-3">{t('El destino', 'The destination')}</p>
            <h2 className="text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.08]">
              {t('Una ciudad que se recorre ', 'A city to be explored ')}
              <em>{t('con todos los sentidos.', 'with all your senses.')}</em>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-abyss/75 sm:text-lg">
              {t('Cartagena de Indias guarda murallas del siglo XVI, plazas coloniales y balcones floridos frente al mar Caribe. Basta caminar hasta Getsemaní o subir a una embarcación para descubrir otra cara: arte urbano, islas de aguas turquesa y atardeceres que se quedan en la memoria.', 'Cartagena de Indias holds 16th-century walls, colonial plazas and flower-covered balconies facing the Caribbean Sea. Walk to Getsemaní or step aboard a boat to discover another side: street art, turquoise islands and sunsets you will remember.')}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={t('Lo que define a Cartagena', 'What defines Cartagena')}>
              {destinationTags.map((tag) => (
                <li key={tag[0]} className="rounded-full bg-white px-3.5 py-1.5 text-[0.8rem] font-bold text-abyss/80 ring-1 ring-abyss/10">
                  {t(tag[0], tag[1])}
                </li>
              ))}
            </ul>
            <Link to="/#experiencias" className="btn-coral group mt-8">
              {t('Ver los tours', 'See the tours')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
