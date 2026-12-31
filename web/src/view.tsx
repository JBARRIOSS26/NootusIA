import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

export type SiteView = 'nootus' | 'sira'

const SIRA_HASHES = new Set([
  '#sira',
  '#sira-reto',
  '#sira-agente',
  '#sira-panel',
  '#simulador',
  '#sira-roi',
])

const NOOTUS_HASHES = new Set([
  '#servicios',
  '#proximas',
  '#metodologia',
  '#seguridad',
  '#nosotros',
])

function getInitialView(): SiteView {
  if (typeof window === 'undefined') return 'nootus'
  const hash = window.location.hash.toLowerCase()
  const params = new URLSearchParams(window.location.search)
  if (params.get('view') === 'sira' || SIRA_HASHES.has(hash)) return 'sira'
  return 'nootus'
}

type ViewCtx = {
  view: SiteView
  switchView: (next: SiteView, targetHash?: string) => void
}

const Ctx = createContext<ViewCtx>({
  view: 'nootus',
  switchView: () => {},
})

export function ViewProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<SiteView>(getInitialView)

  const scrollToTarget = useCallback((targetHash?: string) => {
    if (!targetHash || targetHash === '#top' || targetHash === '#sira') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const id = targetHash.replace(/^#/, '')
    const tryScroll = (attempts = 0) => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (attempts < 10) {
        window.setTimeout(() => tryScroll(attempts + 1), 40)
      }
    }
    window.setTimeout(() => tryScroll(0), 60)
  }, [])

  const switchView = useCallback(
    (next: SiteView, targetHash?: string) => {
      const hashToSet = targetHash ?? (next === 'sira' ? '#sira' : '')
      if (typeof window !== 'undefined') {
        const newUrl = hashToSet
          ? `${window.location.pathname}${hashToSet}`
          : window.location.pathname
        window.history.pushState({ view: next }, '', newUrl)
      }
      setView(next)
      scrollToTarget(targetHash)
    },
    [scrollToTarget],
  )

  useEffect(() => {
    document.title =
      view === 'sira'
        ? 'SIRA by NOOTUS IA | Reservas y administración inteligente para restaurantes'
        : 'NOOTUS IA | Inteligencia artificial aplicada a empresas en México'
  }, [view])

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.toLowerCase()
      if (SIRA_HASHES.has(hash)) {
        setView('sira')
        scrollToTarget(hash)
      } else if (NOOTUS_HASHES.has(hash) || hash === '' || hash === '#top') {
        setView('nootus')
        if (hash && hash !== '#top') scrollToTarget(hash)
      }
    }
    window.addEventListener('hashchange', syncFromHash)
    window.addEventListener('popstate', syncFromHash)
    return () => {
      window.removeEventListener('hashchange', syncFromHash)
      window.removeEventListener('popstate', syncFromHash)
    }
  }, [scrollToTarget])

  return <Ctx.Provider value={{ view, switchView }}>{children}</Ctx.Provider>
}

export const useView = () => useContext(Ctx)
