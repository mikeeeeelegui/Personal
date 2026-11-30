import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/manrope'
import './styles/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LegalPage } from './pages/LegalPage'

const page = document.body.dataset.page === 'data' ? 'data' : 'privacy'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LegalPage page={page} />
  </StrictMode>,
)
