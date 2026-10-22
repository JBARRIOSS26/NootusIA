import { useEffect, useState } from 'react'
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center ${className}`} aria-label="NOOTUS IA — Inicio">
      <img src="/brand/nootus-logo.png" alt="NOOTUS IA" className="h-9 w-auto select-none" draggable={false} />
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])
  const link = 'text-sm text-silver-soft hover:text-white transition-colors'
  const nav = [['Servicios', '#servicios'], ['Metodología', '#metodologia'], ['Seguridad', '#seguridad'], ['Nosotros', '#nosotros']]
  return (
    <header id="top" className="sticky top-0 z-50">
      <a href="#sira" className="group block bg-gradient-to-r from-transparent via-gold/10 to-transparent border-b border-white/5 text-center py-1.5 px-4 text-[11px] sm:text-xs text-silver-soft hover:text-white transition">
        <img src="/brand/sira-mark.png" alt="" className="inline h-3.5 w-auto mr-2 -mt-0.5" />
        Conoce <b className="text-gold font-semibold">SIRA</b>, la solución de NOOTUS IA para restauración
        <ArrowRight size={12} className="inline ml-1.5 transition group-hover:translate-x-1" />
      </a>
      <div className={`transition-all ${scrolled ? 'bg-obsidian/85 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-[72px] flex items-center justify-between" aria-label="Principal">
          <Logo />
          <ul className="hidden lg:flex items-center gap-8">
            <li><a className={link} href="#servicios">Servicios</a></li>
            <li className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
              <button id="nav-products" className={`${link} flex items-center gap-1`} aria-haspopup="true" aria-expanded={drop}>
                Productos <ChevronDown size={14} className={`transition ${drop ? 'rotate-180' : ''}`} />
              </button>
              {drop && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
                  <div className="glass !bg-zinc-950/95 p-2 w-72 shadow-2xl">
                    <a href="#sira" className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gold/5 group">
                      <span className="h-10 w-10 rounded-lg bg-black border border-gold/30 grid place-items-center"><img src="/brand/sira-mark.png" alt="" className="h-6" /></span>
                      <span><span className="block text-sm font-semibold text-white group-hover:text-gold">SIRA</span><span className="block text-xs text-silver-dim">Reservas y administración para restauración</span></span>
                    </a>
                    <a href="#proximas" className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5">
                      <span className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 grid place-items-center text-silver-soft text-lg">+</span>
                      <span><span className="block text-sm font-semibold text-white">Próximas soluciones</span><span className="block text-xs text-silver-dim">Líneas en exploración</span></span>
                    </a>
                  </div>
                </div>
              )}
            </li>
            {nav.slice(1).map(([t, h]) => <li key={h}><a className={link} href={h}>{t}</a></li>)}
          </ul>
          <div className="hidden lg:flex items-center gap-3">
            <a id="nav-contact" href="#contacto" className="btn-primary !py-2.5 text-sm">Agendar diagnóstico</a>
          </div>
          <button className="lg:hidden text-white" onClick={() => setOpen(!open)} aria-label="Abrir menú">{open ? <X /> : <Menu />}</button>
        </nav>
        {open && (
          <div className="lg:hidden px-4 pb-5 flex flex-col gap-3 bg-obsidian/95 border-b border-white/10" onClick={() => setOpen(false)}>
            <a className={link} href="#servicios">Servicios</a>
            <a className={`${link} !text-gold`} href="#sira">SIRA · Restauración</a>
            <a className={link} href="#proximas">Próximas soluciones</a>
            {nav.slice(1).map(([t, h]) => <a key={h} className={link} href={h}>{t}</a>)}
            <a href="#contacto" className="btn-primary">Agendar diagnóstico</a>
          </div>
        )}
      </div>
    </header>
  )
}
