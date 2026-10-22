import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'es' | 'en'

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: <T>(es: T, en: T) => T }
const LangContext = createContext<Ctx | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('nootus-lang') === 'en' ? 'en' : 'es'))
  useEffect(() => {
    localStorage.setItem('nootus-lang', lang)
    document.documentElement.lang = lang === 'es' ? 'es-MX' : 'en'
    document.title = lang === 'es'
      ? 'NOOTUS IA | Inteligencia artificial aplicada a empresas en México'
      : 'NOOTUS IA | Applied artificial intelligence for businesses in Mexico'
  }, [lang])
  const t = <T,>(es: T, en: T) => (lang === 'es' ? es : en)
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export function useLang() {
  const c = useContext(LangContext)
  if (!c) throw new Error('useLang must be used inside LangProvider')
  return c
}
