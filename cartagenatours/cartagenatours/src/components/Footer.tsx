import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import { site } from '../config/site'
import { Logo } from './Logo'

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-white pb-24 md:pb-0">
      <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-ocean via-turq to-coral" />
      <div className="container-x flex flex-col items-center justify-between gap-5 py-8 md:flex-row">
        <Logo tone="dark" />
        <nav aria-label={t('Pie de página', 'Footer')}>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold">
            {site.nav.map((n) => (
              <li key={n.id}>
                <Link to={n.to} className="text-abyss/75 hover:text-coral">{t(n.label, n.en)}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-center text-xs text-abyss/60 md:text-right">
          <p>© {new Date().getFullYear()} {site.name}. {t('Todos los derechos reservados.', 'All rights reserved.')}</p>
          <p>{t('Las cotizaciones se confirman directamente con la agencia.', 'Quotes are confirmed directly with the agency.')}</p>
        </div>
      </div>
    </footer>
  )
}
