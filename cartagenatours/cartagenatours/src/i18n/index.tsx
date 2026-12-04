import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { frUi } from './fr'

export type Lang = 'es' | 'en' | 'fr'
const KEY = 'mat:lang'

interface Ctx {
  lang: Lang
  setLang: (l: Lang) => void
  /** Texto según el idioma activo: t('Hola', 'Hello'). El francés sale de i18n/fr.ts (clave = texto en español) o del 3.er argumento. */
  t: (es: string, en: string, fr?: string) => string
}

const LangContext = createContext<Ctx>({ lang: 'es', setLang: () => undefined, t: (es) => es })

function initialLang(): Lang {
  // Sitio solo en español (el selector de idioma se quitó)
  return 'es'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(KEY, l)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (es, en, fr) => (lang === 'en' ? en : lang === 'fr' ? (fr ?? frUi[es] ?? en) : es) }), [lang, setLang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
