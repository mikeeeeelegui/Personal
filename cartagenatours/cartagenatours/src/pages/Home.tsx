import { useEffect } from 'react'
import { site } from '../config/site'
import { useLang } from '../i18n'
import { PhotoHero } from '../components/PhotoHero'
import { TourGrid } from '../components/TourGrid'
import { Destinos } from '../components/Destinos'
import { WhyUs } from '../components/WhyUs'
import { Testimonials } from '../components/Testimonials'
import { Contacto } from '../components/Contacto'

export default function Home() {
  const { lang } = useLang()
  useEffect(() => {
    document.title = `${site.name} | ${lang === 'en' ? 'Tours and experiences in Cartagena de Indias' : lang === 'fr' ? 'Tours et expériences à Carthagène des Indes' : 'Tours y experiencias en Cartagena de Indias'}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', lang === 'en' ? site.descriptionEn : lang === 'fr' ? site.descriptionFr : site.description)
  }, [lang])
  return (
    <>
      <PhotoHero />
      <TourGrid />
      <Destinos />
      <Contacto />
      <WhyUs />
      <Testimonials />
    </>
  )
}
