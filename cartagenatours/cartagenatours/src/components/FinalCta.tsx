import { Link } from 'react-router-dom'
import { getImage } from '../data/images'
import { defaultWhatsAppUrl } from '../utils/whatsapp'
import { SmartImage } from './SmartImage'
import { ParallaxBg } from './Parallax'
import { RevealLines, Reveal } from './Reveal'
import { WhatsAppIcon } from './Icons'
import { useLang } from '../i18n'

export function FinalCta() {
  const { lang, t } = useLang()
  return (
    <section id="contacto" className="relative isolate overflow-hidden bg-white py-20 text-abyss sm:py-28">
      <ParallaxBg>
        <SmartImage image={getImage('rosarioPlaya')} width={2000} className="h-full w-full" sizes="100vw" imgClassName="motion-safe:animate-kenburns" />
      </ParallaxBg>
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-sun/35 blur-3xl motion-safe:animate-sunPulse" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-white via-white/75 to-white/80" />
      <div className="container-x text-center">
        <Reveal>
          <p className="eyebrow mb-6">{t('Tu turno', 'Your turn')}</p>
        </Reveal>
        <RevealLines
          className="mx-auto max-w-3xl text-[clamp(1.9rem,5vw,3.4rem)] leading-[1.08]"
          lines={[t('Tu próxima historia', 'Your next story'), <em key="e" className="font-normal text-ocean">{t('comienza en Cartagena.', 'begins in Cartagena.')}</em>]}
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-abyss/80">
            {t('Cuéntanos cómo imaginas tu viaje y te ayudaremos a encontrar una experiencia que se adapte a ti.', 'Tell us how you imagine your trip and we will help you find an experience that suits you.')}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={defaultWhatsAppUrl(lang)} target="_blank" rel="noopener noreferrer" className="btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> {t('Planear mi experiencia', 'Plan my experience')}
            </a>
            <Link to="/#experiencias" className="btn-ghost-light">
              {t('Explorar experiencias', 'Explore experiences')}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
