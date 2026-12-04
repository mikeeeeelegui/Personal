import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { SelectionDrawer } from './components/SelectionDrawer'
import { WhatsAppButton } from './components/WhatsAppButton'
import Home from './pages/Home'
import { useLang } from './i18n'

const TourPage = lazy(() => import('./pages/TourPage'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Gestiona scroll: anclas (#seccion) en la home y vuelta arriba al cambiar de página. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let tries = 0
      const go = () => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else if (tries++ < 20) setTimeout(go, 50)
      }
      go()
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [pathname, hash, key])
  return null
}

export default function App() {
  const { t } = useLang()
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-ocean px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {t('Saltar al contenido', 'Skip to content')}
      </a>
      <ScrollManager />
      <Navbar />
      <SelectionDrawer />
      <main id="main" className={pathname === '/' ? '' : 'pt-[64px] sm:pt-[72px]'}>
        <Suspense fallback={<div className="min-h-[60svh] bg-white" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tour/:slug" element={<TourPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
