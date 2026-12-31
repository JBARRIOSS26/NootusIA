import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, ChevronDown, ArrowRight, ArrowLeft, Globe } from 'lucide-react'
import { useLang } from '../i18n'
import { useView } from '../view'

export function Logo({ className = '' }: { className?: string }) {
  const { switchView } = useView()
  return (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault()
        switchView('nootus', '#top')
      }}
      className={`flex items-center ${className}`}
      aria-label="NOOTUS IA"
    >
      <img src="/brand/nootus-logo.png" alt="NOOTUS IA" className="h-9 w-auto select-none" draggable={false} />
    </a>
  )
}

export function BrandSwitch({ compact = false }: { compact?: boolean }) {
  const { view, switchView } = useView()
  const { t } = useLang()

  return (
    <div
      role="tablist"
      aria-label={t('Cambiar entre NOOTUS IA y SIRA', 'Switch between NOOTUS IA and SIRA')}
      className={`relative inline-flex items-center rounded-full border p-1 transition-colors ${
        view === 'sira'
          ? 'border-gold/35 bg-black/80 shadow-[0_0_24px_-8px_rgba(229,195,132,0.45)]'
          : 'border-white/15 bg-zinc-950/80'
      }`}
    >
      <button
        id={compact ? 'switch-nootus-mobile' : 'switch-nootus'}
        type="button"
        role="tab"
        aria-selected={view === 'nootus'}
        onClick={() => switchView('nootus')}
        className={`relative z-10 flex items-center gap-1.5 rounded-full font-semibold transition-colors ${
          compact ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs'
        } ${view === 'nootus' ? 'text-obsidian' : 'text-silver-soft hover:text-white'}`}
      >
        {view === 'nootus' && (
          <motion.span
            layoutId={compact ? 'brand-switch-pill-mobile' : 'brand-switch-pill'}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_2px_14px_rgba(255,255,255,0.35)]"
          />
        )}
        <span>NOOTUS IA</span>
      </button>

      <button
        id={compact ? 'switch-sira-mobile' : 'switch-sira'}
        type="button"
        role="tab"
        aria-selected={view === 'sira'}
        onClick={() => switchView('sira')}
        className={`relative z-10 flex items-center gap-1.5 rounded-full font-semibold transition-colors ${
          compact ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs'
        } ${view === 'sira' ? 'text-obsidian' : 'text-gold/90 hover:text-gold'}`}
      >
        {view === 'sira' && (
          <motion.span
            layoutId={compact ? 'brand-switch-pill-mobile' : 'brand-switch-pill'}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep shadow-[0_2px_16px_rgba(229,195,132,0.5)]"
          />
        )}
        <img
          src="/brand/sira-mark.png"
          alt=""
          className={`h-3.5 w-auto select-none transition ${view === 'sira' ? 'brightness-0' : ''}`}
          draggable={false}
        />
        <span>SIRA</span>
      </button>
    </div>
  )
}

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLang()
  return (
    <button
      id="lang-toggle"
      onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
      aria-label={t('Cambiar idioma a inglés', 'Switch language to Spanish')}
      className={`flex items-center gap-1.5 text-xs font-semibold text-silver-soft hover:text-white border border-white/10 hover:border-white/25 rounded-lg px-2.5 py-1.5 transition ${className}`}
    >
      <Globe size={14} /> <span className={lang === 'es' ? 'text-white' : ''}>ES</span>
      <span className="text-silver-dim">/</span>
      <span className={lang === 'en' ? 'text-white' : ''}>EN</span>
    </button>
  )
}

export default function Header() {
  const { t } = useLang()
  const { view, switchView } = useView()
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])

  const link = 'text-sm text-silver-soft hover:text-white transition-colors'
  const siraLink = 'text-sm text-silver-soft hover:text-gold transition-colors'

  const nootusNav: [string, string][] = [
    [t('Metodología', 'Methodology'), '#metodologia'],
    [t('Seguridad', 'Security'), '#seguridad'],
    [t('Nosotros', 'About'), '#nosotros'],
  ]

  const siraNav: [string, string][] = [
    [t('El reto', 'Challenge'), '#sira-reto'],
    [t('Agente IA', 'AI Agent'), '#sira-agente'],
    [t('Panel', 'Console'), '#sira-panel'],
    [t('Simulador', 'Simulator'), '#simulador'],
    [t('ROI', 'ROI'), '#sira-roi'],
  ]

  const cta = view === 'sira' ? t('Solicitar demo', 'Request demo') : t('Agendar diagnóstico', 'Book a discovery call')

  return (
    <header id="top" className="sticky top-0 z-50">
      {view === 'nootus' ? (
        <button
          type="button"
          onClick={() => switchView('sira')}
          className="group w-full block bg-gradient-to-r from-transparent via-gold/10 to-transparent border-b border-white/5 text-center py-1.5 px-4 text-[11px] sm:text-xs text-silver-soft hover:text-white transition"
        >
          <img src="/brand/sira-mark.png" alt="" className="inline h-3.5 w-auto mr-2 -mt-0.5" />
          {t(
            <>
              Conoce <b className="text-gold font-semibold">SIRA</b>, nuestra solución dedicada para restaurantes
            </>,
            <>
              Explore <b className="text-gold font-semibold">SIRA</b>, our dedicated solution for restaurants
            </>
          )}
          <ArrowRight size={12} className="inline ml-1.5 transition group-hover:translate-x-1" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => switchView('nootus')}
          className="group w-full block bg-gradient-to-r from-transparent via-white/10 to-transparent border-b border-gold/15 text-center py-1.5 px-4 text-[11px] sm:text-xs text-silver-soft hover:text-white transition"
        >
          <ArrowLeft size={12} className="inline mr-1.5 transition group-hover:-translate-x-1" />
          {t(
            <>
              <b className="text-gold font-semibold">SIRA</b> es un desarrollo de <b className="text-white font-semibold">NOOTUS IA</b> · Volver al sitio corporativo
            </>,
            <>
              <b className="text-gold font-semibold">SIRA</b> is a product by <b className="text-white font-semibold">NOOTUS IA</b> · Back to corporate site
            </>
          )}
        </button>
      )}

      <div
        className={`transition-all ${
          scrolled
            ? view === 'sira'
              ? 'bg-black/85 backdrop-blur-xl border-b border-gold/15'
              : 'bg-obsidian/85 backdrop-blur-xl border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4" aria-label={t('Principal', 'Main')}>
          <div className="flex items-center gap-4">
            <Logo />
            <div className="hidden md:block">
              <BrandSwitch />
            </div>
          </div>

          {view === 'nootus' ? (
            <ul className="hidden lg:flex items-center gap-7">
              <li>
                <a className={link} href="#servicios">
                  {t('Servicios', 'Services')}
                </a>
              </li>
              <li className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                <button id="nav-products" className={`${link} flex items-center gap-1`} aria-haspopup="true" aria-expanded={drop}>
                  {t('Productos', 'Products')} <ChevronDown size={14} className={`transition ${drop ? 'rotate-180' : ''}`} />
                </button>
                {drop && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
                    <div className="glass !bg-zinc-950/95 p-2 w-72 shadow-2xl">
                      <button
                        type="button"
                        onClick={() => {
                          setDrop(false)
                          switchView('sira')
                        }}
                        className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gold/5 group"
                      >
                        <span className="h-10 w-10 rounded-lg bg-black border border-gold/30 grid place-items-center shrink-0">
                          <img src="/brand/sira-mark.png" alt="" className="h-6" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-white group-hover:text-gold">SIRA</span>
                          <span className="block text-xs text-silver-dim">
                            {t('Reservas y administración para restauración', 'Bookings & management for restaurants')}
                          </span>
                        </span>
                      </button>
                      <a
                        href="#proximas"
                        onClick={() => setDrop(false)}
                        className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5"
                      >
                        <span className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 grid place-items-center text-silver-soft text-lg shrink-0">+</span>
                        <span>
                          <span className="block text-sm font-semibold text-white">{t('Próximas soluciones', 'Upcoming solutions')}</span>
                          <span className="block text-xs text-silver-dim">{t('Líneas en exploración', 'Lines under exploration')}</span>
                        </span>
                      </a>
                    </div>
                  </div>
                )}
              </li>
              {nootusNav.map(([l, h]) => (
                <li key={h}>
                  <a className={link} href={h}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="hidden lg:flex items-center gap-7">
              {siraNav.map(([l, h]) => (
                <li key={h}>
                  <a className={siraLink} href={h}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="hidden lg:flex items-center gap-3">
            <LangToggle />
            <a id="nav-contact" href="#contacto" className={`${view === 'sira' ? 'btn-gold' : 'btn-primary'} !py-2.5 text-sm`}>
              {cta}
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-2.5">
            <div className="md:hidden">
              <BrandSwitch compact />
            </div>
            <LangToggle />
            <button className="text-white" onClick={() => setOpen(!open)} aria-label={t('Abrir menú', 'Open menu')}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </nav>

        {open && (
          <div
            className="lg:hidden px-4 pb-5 pt-2 flex flex-col gap-3 bg-obsidian/95 border-b border-white/10"
            onClick={() => setOpen(false)}
          >
            {view === 'nootus' ? (
              <>
                <a className={link} href="#servicios">
                  {t('Servicios', 'Services')}
                </a>
                <button
                  type="button"
                  onClick={() => switchView('sira')}
                  className={`${link} !text-gold text-left flex items-center gap-2`}
                >
                  <img src="/brand/sira-mark.png" alt="" className="h-3.5 w-auto" />
                  {t('Cambiar a SIRA · Restauración →', 'Switch to SIRA · Restaurants →')}
                </button>
                <a className={link} href="#proximas">
                  {t('Próximas soluciones', 'Upcoming solutions')}
                </a>
                {nootusNav.map(([l, h]) => (
                  <a key={h} className={link} href={h}>
                    {l}
                  </a>
                ))}
                <a href="#contacto" className="btn-primary mt-1">
                  {cta}
                </a>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => switchView('nootus')}
                  className={`${link} text-left flex items-center gap-1.5 text-white`}
                >
                  <ArrowLeft size={14} /> {t('Volver a NOOTUS IA', 'Back to NOOTUS IA')}
                </button>
                {siraNav.map(([l, h]) => (
                  <a key={h} className={siraLink} href={h}>
                    {l}
                  </a>
                ))}
                <a href="#contacto" className="btn-gold mt-1">
                  {cta}
                </a>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
