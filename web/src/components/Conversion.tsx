import { useState } from 'react'
import { CheckCircle2, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Logo } from './Header'

const interests = ['Automatización de procesos', 'Agente de WhatsApp', 'Agente de voz', 'Integración de APIs', 'Consultoría en IA', 'Análisis de datos', 'SIRA · Restauración', 'Solución a medida']

export function Contact() {
  const [v, setV] = useState({ name: '', company: '', phone: '', email: '', interest: '', msg: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const x: Record<string, string> = {}
    if (v.name.trim().length < 3) x.name = 'Indica tu nombre completo'
    if (!v.company.trim()) x.company = 'Indica el nombre de tu empresa'
    if (!/^\+?[0-9\s-]{10,15}$/.test(v.phone.trim())) x.phone = 'Teléfono no válido (10 dígitos)'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) x.email = 'Correo no válido'
    if (!v.interest) x.interest = 'Selecciona un área de interés'
    setErr(x)
    if (!Object.keys(x).length) setDone(true)
  }
  const F = (k: keyof typeof v, label: string, ph: string, type = 'text') => (
    <div>
      <label htmlFor={`lead-${k}`} className="text-sm text-silver">{label}</label>
      <input id={`lead-${k}`} type={type} placeholder={ph} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} className={`field mt-1.5 ${err[k] ? '!border-red-500/70' : ''}`} />
      {err[k] && <p className="text-xs text-red-400 mt-1">{err[k]}</p>}
    </div>
  )
  const isSira = v.interest.startsWith('SIRA')
  return (
    <section id="contacto" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-10 items-start">
        <div>
          <div className="eyebrow">Contacto</div>
          <h2 className="h2 mt-3">Empecemos por entender tu operación</h2>
          <p className="mt-5">Cuéntanos qué proceso quieres mejorar. Agendamos un diagnóstico para identificar el problema, evaluar su viabilidad y proponerte un alcance claro.</p>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex gap-3"><MessageCircle size={18} className="text-white shrink-0" /> Te contactamos por WhatsApp o correo para coordinar.</li>
            <li className="flex gap-3"><Mail size={18} className="text-white shrink-0" /> Sin compromisos: primero entendemos, luego proponemos.</li>
            <li className="flex gap-3"><MapPin size={18} className="text-white shrink-0" /> Zona Metropolitana de Guadalajara, Jalisco.</li>
          </ul>
        </div>
        <div className={`glass p-6 sm:p-9 transition-colors ${isSira ? '!border-gold/40' : '!border-white/15'}`}>
          {done ? (
            <div className="text-center py-12" role="status">
              <CheckCircle2 className="mx-auto text-emerald-live" size={56} />
              <h3 className="font-display text-3xl font-semibold text-white mt-4">¡Gracias, {v.name.split(' ')[0]}!</h3>
              <p className="mt-3">El equipo de NOOTUS IA revisará tu solicitud sobre <b className="text-white">{v.interest}</b> para {v.company} y te contactará para agendar el diagnóstico.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid sm:grid-cols-2 gap-5">
              {F('name', 'Nombre completo', 'Lucía Marín')}
              {F('company', 'Empresa', 'Tu empresa S.A. de C.V.')}
              {F('phone', 'WhatsApp / Teléfono', '33 1234 5678', 'tel')}
              {F('email', 'Correo electrónico', 'lucia@empresa.mx', 'email')}
              <div className="sm:col-span-2">
                <label htmlFor="lead-interest" className="text-sm text-silver">Área de interés</label>
                <select id="lead-interest" value={v.interest} onChange={(e) => setV({ ...v, interest: e.target.value })} className={`field mt-1.5 ${err.interest ? '!border-red-500/70' : ''} ${v.interest ? '' : 'text-zinc-500'}`}>
                  <option value="" disabled>Selecciona una opción</option>
                  {interests.map((x) => <option key={x}>{x}</option>)}
                </select>
                {err.interest && <p className="text-xs text-red-400 mt-1">{err.interest}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="lead-msg" className="text-sm text-silver">¿Qué proceso quieres mejorar? <span className="text-silver-dim">(opcional)</span></label>
                <textarea id="lead-msg" rows={4} placeholder="Ej. recibimos muchas consultas por WhatsApp y no alcanzamos a responder a tiempo…" value={v.msg} onChange={(e) => setV({ ...v, msg: e.target.value })} className="field mt-1.5 resize-none" />
              </div>
              <button id="lead-submit" className={`${isSira ? 'btn-gold' : 'btn-primary'} sm:col-span-2`}>{isSira ? 'Solicitar demo de SIRA' : 'Agendar diagnóstico'}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const cols: [string, [string, string][]][] = [
    ['Servicios', [['Automatización de procesos', '#servicios'], ['Agentes de WhatsApp y voz', '#servicios'], ['Integración de APIs', '#servicios'], ['Consultoría y datos', '#servicios']]],
    ['Empresa', [['Metodología', '#metodologia'], ['Seguridad y datos', '#seguridad'], ['Nosotros', '#nosotros'], ['Contacto', '#contacto']]],
  ]
  return (
    <footer className="border-t border-white/10 bg-carbon/80 mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Logo />
          <p className="text-sm mt-5">Soluciones de inteligencia artificial aplicada a empresas en México.</p>
        </div>
        {cols.map(([t, ls]) => (
          <nav key={t} aria-label={t}>
            <h3 className="text-white font-semibold mb-4">{t}</h3>
            <ul className="space-y-2.5 text-sm">{ls.map(([l, h]) => <li key={l}><a href={h} className="hover:text-white transition">{l}</a></li>)}</ul>
          </nav>
        ))}
        <div>
          <h3 className="text-white font-semibold mb-4">Productos</h3>
          <a href="#sira" className="block rounded-2xl border border-gold/25 bg-black p-4 hover:border-gold/50 transition group">
            <img src="/brand/sira-logo.png" alt="SIRA by NOOTUS IA" className="w-24 mx-auto group-hover:scale-105 transition" />
            <div className="mt-3 text-center text-xs text-silver-dim">Solución de NOOTUS IA para restauración</div>
          </a>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 px-4 text-center text-xs text-silver-dim">© 2026 NOOTUS IA · Guadalajara, Jalisco, México. SIRA es una solución de NOOTUS IA.</div>
    </footer>
  )
}
