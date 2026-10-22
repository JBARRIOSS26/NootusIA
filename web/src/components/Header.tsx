import { useEffect, useState } from 'react'
import { Menu, X, ChevronDown, ArrowRight, Globe } from 'lucide-react'
import { useLang } from '../i18n'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center ${className}`} aria-label="NOOTUS IA">
      <img src="/brand/nootus-logo.png" alt="NOOTUS IA" className="h-9 w-auto select-none" draggable={false} />
    </a>
  )
}

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLang()
  return (
    <button id="lang-toggle" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label={t('Cambiar idioma a inglés', 'Switch language to Spanish')}
      className={`flex items-center gap-1.5 text-xs font-semibold text-silver-soft hover:text-white border border-white/10 hover:border-white/25 rounded-lg px-2.5 py-1.5 transition ${className}`}>
      <Globe size={14} /> <span className={lang === 'es' ? 'text-white' : ''}>ES</span><span className="text-silver-dim">/</span><span className={lang === 'en' ? 'text-white' : ''}>EN</span>
    </button>
  )
}

export default function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])
  const link = 'text-sm text-silver-soft hover:text-white transition-colors'
  const nav = [[t('Metodología', 'Methodology'), '#metodologia'], [t('Seguridad', 'Security'), '#seguridad'], [t('Nosotros', 'About'), '#nosotros']]
  const cta = t('Agendar diagnóstico', 'Book a discovery call')
  return (
    <header id="top" className="sticky top-0 z-50">
      <a href="#sira" className="group block bg-gradient-to-r from-transparent via-gold/10 to-transparent border-b border-white/5 text-center py-1.5 px-4 text-[11px] sm:text-xs text-silver-soft hover:text-white transition">
        <img src="/brand/sira-mark.png" alt="" className="inline h-3.5 w-auto mr-2 -mt-0.5" />
        {t(<>Conoce <b className="text-gold font-semibold">SIRA</b>, la solución de NOOTUS IA para restauración</>, <>Meet <b className="text-gold font-semibold">SIRA</b>, NOOTUS IA’s solution for restaurants</>)}
        <ArrowRight size={12} className="inline ml-1.5 transition group-hover:translate-x-1" />
      </a>
      <div className={`transition-all ${scrolled ? 'bg-obsidian/85 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-[72px] flex items-center justify-between" aria-label={t('Principal', 'Main')}>
          <Logo />
          <ul className="hidden lg:flex items-center gap-8">
            <li><a className={link} href="#servicios">{t('Servicios', 'Services')}</a></li>
            <li className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
              <button id="nav-products" className={`${link} flex items-center gap-1`} aria-haspopup="true" aria-expanded={drop}>
                {t('Productos', 'Products')} <ChevronDown size={14} className={`transition ${drop ? 'rotate-180' : ''}`} />
              </button>
              {drop && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
                  <div className="glass !bg-zinc-950/95 p-2 w-72 shadow-2xl">
                    <a href="#sira" className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gold/5 group">
                      <span className="h-10 w-10 rounded-lg bg-black border border-gold/30 grid place-items-center"><img src="/brand/sira-mark.png" alt="" className="h-6" /></span>
                      <span><span className="block text-sm font-semibold text-white group-hover:text-gold">SIRA</span><span className="block text-xs text-silver-dim">{t('Reservas y administración para restauración', 'Bookings & management for restaurants')}</span></span>
                    </a>
                    <a href="#proximas" className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5">
                      <span className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 grid place-items-center text-silver-soft text-lg">+</span>
                      <span><span className="block text-sm font-semibold text-white">{t('Próximas soluciones', 'Upcoming solutions')}</span><span className="block text-xs text-silver-dim">{t('Líneas en exploración', 'Lines under exploration')}</span></span>
                    </a>
                  </div>
                </div>
              )}
            </li>
            {nav.map(([l, h]) => <li key={h}><a className={link} href={h}>{l}</a></li>)}
          </ul>
          <div className="hidden lg:flex items-center gap-3">
            <LangToggle />
            <a id="nav-contact" href="#contacto" className="btn-primary !py-2.5 text-sm">{cta}</a>
          </div>
          <div className="lg:hidden flex items-center gap-3">
            <LangToggle />
            <button className="text-white" onClick={() => setOpen(!open)} aria-label={t('Abrir menú', 'Open menu')}>{open ? <X /> : <Menu />}</button>
          </div>
        </nav>
        {open && (
          <div className="lg:hidden px-4 pb-5 flex flex-col gap-3 bg-obsidian/95 border-b border-white/10" onClick={() => setOpen(false)}>
            <a className={link} href="#servicios">{t('Servicios', 'Services')}</a>
            <a className={`${link} !text-gold`} href="#sira">{t('SIRA · Restauración', 'SIRA · Restaurants')}</a>
            <a className={link} href="#proximas">{t('Próximas soluciones', 'Upcoming solutions')}</a>
            {nav.map(([l, h]) => <a key={h} className={link} href={h}>{l}</a>)}
            <a href="#contacto" className="btn-primary">{cta}</a>
          </div>
        )}
      </div>
    </header>
  )
}
