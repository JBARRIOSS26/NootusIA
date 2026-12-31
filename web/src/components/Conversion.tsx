import { useState } from 'react'
import { CheckCircle2, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Logo } from './Header'
import { useLang } from '../i18n'
import { useView } from '../view'

export function Contact() {
  const { t } = useLang()
  const { view } = useView()
  const interests = [
    { id: 'auto', label: t('Automatización de procesos', 'Process automation') },
    { id: 'wa', label: t('Agente de WhatsApp', 'WhatsApp AI agent') },
    { id: 'voice', label: t('Agente de voz', 'Voice AI agent') },
    { id: 'api', label: t('Integración de APIs', 'API integration') },
    { id: 'consult', label: t('Consultoría en IA', 'AI consulting') },
    { id: 'data', label: t('Análisis de datos', 'Data analytics') },
    { id: 'sira', label: t('SIRA · Restauración', 'SIRA · Hospitality solution') },
    { id: 'custom', label: t('Solución a medida', 'Custom solution') },
  ]

  const [v, setV] = useState({ name: '', company: '', phone: '', email: '', interest: view === 'sira' ? 'sira' : '', msg: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const x: Record<string, string> = {}
    if (v.name.trim().length < 3) x.name = t('Indica tu nombre completo', 'Please enter your full name')
    if (!v.company.trim()) x.company = t('Indica el nombre de tu empresa', 'Please enter your company name')
    if (!/^\+?[0-9\s-]{10,15}$/.test(v.phone.trim())) x.phone = t('Teléfono no válido (10 dígitos)', 'Invalid phone number (10+ digits)')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) x.email = t('Correo no válido', 'Invalid email address')
    if (!v.interest) x.interest = t('Selecciona un área de interés', 'Please select an area of interest')
    setErr(x)
    if (!Object.keys(x).length) setDone(true)
  }

  const F = (k: keyof typeof v, label: string, ph: string, type = 'text') => (
    <div>
      <label htmlFor={`lead-${k}`} className="text-sm text-silver">{label}</label>
      <input
        id={`lead-${k}`}
        type={type}
        placeholder={ph}
        value={v[k]}
        onChange={(e) => setV({ ...v, [k]: e.target.value })}
        className={`field mt-1.5 ${err[k] ? '!border-red-500/70' : ''}`}
      />
      {err[k] && <p className="text-xs text-red-400 mt-1">{err[k]}</p>}
    </div>
  )

  const isSira = v.interest === 'sira' || view === 'sira'

  return (
    <section id="contacto" className="mx-auto max-w-7xl px-4 sm:px-6 py-24 scroll-mt-24">
      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-10 items-start">
        <div>
          <div className={view === 'sira' ? 'eyebrow-gold' : 'eyebrow'}>
            {view === 'sira' ? t('Contacto · SIRA', 'Contact · SIRA') : t('Contacto', 'Contact')}
          </div>
          <h2 className="h2 mt-3">
            {view === 'sira'
              ? t('Lleva SIRA a tu restaurante', 'Bring SIRA to your restaurant')
              : t('Empecemos por entender tu operación', 'Let’s start by diagnosing your workflow')}
          </h2>
          <p className="mt-5">
            {view === 'sira'
              ? t(
                  'Agenda una demostración en vivo de SIRA adaptada a tu operación: reservas por WhatsApp y voz, mapa de mesas y menú sincronizado.',
                  'Schedule a live SIRA walkthrough tailored to your floor: WhatsApp & voice bookings, live table map, and synced menu.'
                )
              : t(
                  'Cuéntanos qué proceso quieres mejorar. Agendamos un diagnóstico para identificar el problema, evaluar su viabilidad y proponerte un alcance claro.',
                  'Tell us what process you wish to optimize. We schedule a technical discovery call to identify bottlenecks, evaluate feasibility, and scope a clear deliverable.'
                )}
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex gap-3">
              <MessageCircle size={18} className="text-white shrink-0" />{' '}
              {t('Te contactamos por WhatsApp o correo para coordinar.', 'We reach out via WhatsApp or email to coordinate.')}
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="text-white shrink-0" />{' '}
              {t('Sin compromisos: primero entendemos, luego proponemos.', 'No obligations: diagnosis first, proposal second.')}
            </li>
            <li className="flex gap-3">
              <MapPin size={18} className="text-white shrink-0" />{' '}
              {t('Zona Metropolitana de Guadalajara, Jalisco · México.', 'Guadalajara Metropolitan Area, Jalisco · Mexico.')}
            </li>
          </ul>
        </div>
        <div className={`glass p-6 sm:p-9 transition-colors ${isSira ? '!border-gold/40' : '!border-white/15'}`}>
          {done ? (
            <div className="text-center py-12" role="status">
              <CheckCircle2 className="mx-auto text-emerald-live" size={56} />
              <h3 className="font-display text-3xl font-semibold text-white mt-4">
                {t(`¡Gracias, ${v.name.split(' ')[0]}!`, `Thank you, ${v.name.split(' ')[0]}!`)}
              </h3>
              <p className="mt-3">
                {t(
                  `El equipo de NOOTUS IA revisará tu solicitud para ${v.company} y te contactará para agendar el diagnóstico.`,
                  `The NOOTUS IA engineering team will review your inquiry for ${v.company} and reach out to schedule your discovery session.`
                )}
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid sm:grid-cols-2 gap-5">
              {F('name', t('Nombre completo', 'Full name'), 'Lucía Marín')}
              {F('company', t('Empresa', 'Company'), t('Tu empresa S.A. de C.V.', 'Your Company Inc.'))}
              {F('phone', t('WhatsApp / Teléfono', 'WhatsApp / Phone'), '33 1234 5678', 'tel')}
              {F('email', t('Correo electrónico', 'Work email'), 'lucia@empresa.mx', 'email')}
              <div className="sm:col-span-2">
                <label htmlFor="lead-interest" className="text-sm text-silver">
                  {t('Área de interés', 'Area of interest')}
                </label>
                <select
                  id="lead-interest"
                  value={v.interest}
                  onChange={(e) => setV({ ...v, interest: e.target.value })}
                  className={`field mt-1.5 ${err.interest ? '!border-red-500/70' : ''} ${v.interest ? '' : 'text-zinc-500'}`}
                >
                  <option value="" disabled>
                    {t('Selecciona una opción', 'Select an option')}
                  </option>
                  {interests.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.label}
                    </option>
                  ))}
                </select>
                {err.interest && <p className="text-xs text-red-400 mt-1">{err.interest}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="lead-msg" className="text-sm text-silver">
                  {t('¿Qué proceso quieres mejorar?', 'What process do you want to optimize?')}{' '}
                  <span className="text-silver-dim">({t('opcional', 'optional')})</span>
                </label>
                <textarea
                  id="lead-msg"
                  rows={4}
                  placeholder={t(
                    'Ej. recibimos muchas consultas por WhatsApp y no alcanzamos a responder a tiempo…',
                    'E.g. we receive hundreds of inquiries on WhatsApp and cannot respond within minutes…'
                  )}
                  value={v.msg}
                  onChange={(e) => setV({ ...v, msg: e.target.value })}
                  className="field mt-1.5 resize-none"
                />
              </div>
              <button id="lead-submit" className={`${isSira ? 'btn-gold' : 'btn-primary'} sm:col-span-2`}>
                {isSira ? t('Solicitar demo de SIRA', 'Request SIRA demo') : t('Agendar diagnóstico', 'Schedule discovery call')}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useLang()
  const { view, switchView } = useView()
  const cols: [string, [string, string][]][] = [
    [
      t('Servicios', 'Services'),
      [
        [t('Automatización de procesos', 'Process automation'), '#servicios'],
        [t('Agentes de WhatsApp y voz', 'WhatsApp & Voice agents'), '#servicios'],
        [t('Integración de APIs', 'API integrations'), '#servicios'],
        [t('Consultoría y datos', 'AI consulting & Data'), '#servicios'],
      ],
    ],
    [
      t('Empresa', 'Company'),
      [
        [t('Metodología', 'Methodology'), '#metodologia'],
        [t('Seguridad y datos', 'Security & Data'), '#seguridad'],
        [t('Nosotros', 'About us'), '#nosotros'],
        [t('Contacto', 'Contact'), '#contacto'],
      ],
    ],
  ]

  const handleNootusLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === '#contacto') return
    if (view !== 'nootus') {
      e.preventDefault()
      switchView('nootus', href)
    }
  }

  return (
    <footer className="border-t border-white/10 bg-carbon/80 mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Logo />
          <p className="text-sm mt-5">
            {t(
              'Soluciones de inteligencia artificial aplicada a empresas en México.',
              'Applied artificial intelligence solutions for businesses in Mexico.'
            )}
          </p>
        </div>
        {cols.map(([title, ls]) => (
          <nav key={title} aria-label={title}>
            <h3 className="text-white font-semibold mb-4">{title}</h3>
            <ul className="space-y-2.5 text-sm">
              {ls.map(([label, href]) => (
                <li key={label}>
                  <a href={href} onClick={(e) => handleNootusLink(e, href)} className="hover:text-white transition">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h3 className="text-white font-semibold mb-4">{t('Productos', 'Products')}</h3>
          <button
            type="button"
            onClick={() => switchView('sira')}
            className="w-full block rounded-2xl border border-gold/25 bg-black p-4 hover:border-gold/50 transition group"
          >
            <img src="/brand/sira-logo.png" alt="SIRA by NOOTUS IA" className="w-24 mx-auto group-hover:scale-105 transition" />
            <div className="mt-3 text-center text-xs text-silver-dim">
              {t('Solución de NOOTUS IA para restauración', 'NOOTUS IA hospitality solution')}
            </div>
          </button>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 px-4 text-center text-xs text-silver-dim">
        © 2026 NOOTUS IA · Guadalajara, Jalisco, México. SIRA {t('es una solución de', 'is a solution by')} NOOTUS IA.
      </div>
    </footer>
  )
}
