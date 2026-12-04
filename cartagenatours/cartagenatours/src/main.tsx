import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import App from './App'
import { SelectionProvider } from './hooks/useSelection'
import { applyBrandColors } from './utils/theme'
import '@fontsource-variable/fraunces/wght.css'
import '@fontsource-variable/nunito-sans/wght.css'
import '@fontsource/yellowtail/400.css'
import './index.css'
import { LangProvider } from './i18n'

applyBrandColors()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* basename = base de Vite: funciona en la raíz de un dominio o en /repositorio/ de GitHub Pages */}
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <MotionConfig reducedMotion="user">
        <LangProvider>
          <SelectionProvider>
            <App />
          </SelectionProvider>
        </LangProvider>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
)
