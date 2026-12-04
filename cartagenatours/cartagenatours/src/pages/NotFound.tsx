import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { Compass } from 'lucide-react'
import { useLang } from '../i18n'
import { site } from '../config/site'

export default function NotFound() {
  const { t } = useLang()
  useEffect(() => {
    document.title = `${t('Página no encontrada', 'Page not found')} | ${site.name}`
  }, [t])
  return (
    <section className="grid min-h-[80svh] place-items-center bg-white px-6 pb-20 pt-24 text-center text-abyss">
      <div>
        <Compass className="mx-auto mb-6 h-12 w-12 text-turq" aria-hidden="true" />
        <p className="eyebrow mb-3">{t('Error 404', 'Error 404')}</p>
        <h1 className="font-display text-6xl font-medium sm:text-8xl">{t('Nos perdimos en el mar', 'We got lost at sea')}</h1>
        <p className="mx-auto mt-5 max-w-md text-abyss/70">{t('La página que buscas no existe o cambió de lugar. Volvamos a tierra firme.', 'The page you are looking for does not exist or has moved. Let us head back to dry land.')}</p>
        <Link to="/" className="btn-coral mt-8">{t('Volver al inicio', 'Back to home')}</Link>
      </div>
    </section>
  )
}
