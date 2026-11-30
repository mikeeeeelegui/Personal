import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { FloatingActions } from './components/layout/FloatingActions'
import { Header } from './components/layout/Header'
import { About } from './sections/About'
import { BookingSearch } from './sections/BookingSearch'
import { Contact } from './sections/Contact'
import { Discover } from './sections/Discover'
import { Faq } from './sections/Faq'
import { Gallery } from './sections/Gallery'
import { Hero } from './sections/Hero'
import { Location } from './sections/Location'
import { Restaurant } from './sections/Restaurant'
import { Rooms } from './sections/Rooms'
import { Services } from './sections/Services'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#contenido" className="sr-only z-[100] rounded-full bg-forest px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">
          <Hero />
          <BookingSearch />
          <About />
          <Rooms />
          <Services />
          <Restaurant />
          <Discover />
          <Gallery />
          <Location />
          <Faq />
          <Contact />
        </main>
        <Footer />
        <FloatingActions />
      </MotionConfig>
    </LazyMotion>
  )
}
