import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, MessageCircle, CheckCheck, Mic, Radio, PhoneCall, Globe, Play, Pause, ShieldCheck, Ear, DatabaseZap, UserCheck,
  CalendarCheck, Armchair, UtensilsCrossed, Crown, Hand, BarChart3, PhoneMissed, FileSpreadsheet, MessageSquareWarning, UserX, Zap, BellRing, LayoutDashboard, X, Check,
  Camera, CalendarX2, Star, Coins, ScrollText, Sparkles } from 'lucide-react'
import { SectionHead, fade } from './Sections'
import { useLang } from '../i18n'

const tables = [
  { id: 'M1', x: 8, y: 12, s: 'busy' }, { id: 'M2', x: 30, y: 12, s: 'busy' }, { id: 'M3', x: 52, y: 12, s: 'free' },
  { id: 'M4', x: 8, y: 48, s: 'free' }, { id: 'M5', x: 30, y: 48, s: 'busy' }, { id: 'M6', x: 52, y: 48, s: 'free' },
]

function LiveDemo() {
  const { t } = useLang()
  const chat = [
    {
      from: 'user',
      t: t(
        'Hola, ¿tienen mesa para 6 en terraza hoy a las 20:30? Una persona es celíaca.',
        'Hi, table for 6 on the terrace tonight at 8:30pm? One guest is celiac.'
      ),
    },
    {
      from: 'bot',
      t: t(
        'Buenas noches 👋 Tengo disponible la Terraza 2 a las 20:30 para 6 personas y contamos con opciones sin gluten. ¿A nombre de quién registro la reserva?',
        'Good evening 👋 Terrace 2 is available at 8:30pm for 6 and we have certified gluten-free options. Under what name shall I book?'
      ),
    },
    {
      from: 'user',
      t: t('A nombre de Lucía Marín.', 'Under Lucía Marín.'),
    },
    {
      from: 'bot',
      t: t(
        '✅ Listo: Lucía Marín · 6 personas · 20:30 · Terraza 2. Dejé la nota de alergia para cocina y te enviaré un recordatorio.',
        '✅ Confirmed: Lucía Marín · 6 guests · 8:30pm · Terrace 2. Allergy alert noted for kitchen and a reminder has been scheduled.'
      ),
    },
  ]

  const [step, setStep] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s >= chat.length + 3 ? 0 : s + 1)), 1900)
    return () => clearInterval(id)
  }, [chat.length])
  const confirmed = step >= chat.length

  return (
    <div className="grid lg:grid-cols-2 gap-6 items-stretch">
      <div className="glass !bg-black/50 !border-gold/15 p-4 sm:p-5 flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-black border border-gold/40 grid place-items-center"><img src="/brand/sira-mark.png" alt="" className="h-5" /></div>
            <div>
              <div className="text-sm font-semibold text-white">SIRA · {t('Agente', 'Agent')}</div>
              <div className="text-[11px] text-emerald-live">● {t('en línea', 'online')}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-emerald-live/10 border border-emerald-live/30 px-3 py-1 text-[11px] text-emerald-live">
            <MessageCircle size={12} /> WhatsApp <Phone size={12} className="ml-1" />
          </div>
        </div>
        <div className="flex-1 min-h-[300px] py-4 space-y-3 text-sm">
          {chat.slice(0, Math.min(step, chat.length)).map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.from === 'user' ? 'justify-end' : ''}`}>
              <div className={`max-w-[85%] rounded-2xl px-3.5 py-2 ${m.from === 'user' ? 'bg-emerald-deep/80 text-white rounded-br-sm' : 'bg-zinc-800 text-zinc-200 rounded-bl-sm'}`}>
                {m.t}{m.from === 'bot' && <CheckCheck size={12} className="inline ml-1 text-emerald-live" />}
              </div>
            </motion.div>
          ))}
          {step < chat.length && step % 2 === 1 && <div className="text-xs text-zinc-500 animate-pulse">{t('SIRA escribiendo…', 'SIRA typing…')}</div>}
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-zinc-900/70 border border-white/10 px-3 py-2 text-xs text-zinc-500">
          <Mic size={14} /> {t('También atiende llamadas con voz natural', 'Also handles phone calls with natural voice')}
        </div>
      </div>

      <div className="glass !bg-black/50 !border-gold/15 p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="text-sm font-semibold text-white">{t('Panel de Sala SIRA', 'SIRA Floor Dashboard')}</div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-live"><Radio size={12} className="animate-pulseDot" /> {t('EN VIVO', 'LIVE')}</div>
        </div>
        <div className="relative mt-4 h-[300px] rounded-xl border border-white/5 bg-zinc-950/60 overflow-hidden">
          <div className="absolute top-2 left-3 text-[10px] uppercase tracking-widest text-zinc-600">{t('Salón principal', 'Main dining')}</div>
          <div className="absolute right-0 top-0 bottom-0 w-[32%] border-l border-dashed border-gold/30 bg-gold/[0.03]">
            <div className="absolute top-2 left-3 text-[10px] uppercase tracking-widest text-gold/70">{t('Terraza', 'Terrace')}</div>
            <motion.div animate={confirmed ? { scale: [1, 1.08, 1] } : {}} className={`absolute left-1/2 -translate-x-1/2 top-[34%] w-20 h-20 rounded-2xl grid place-items-center text-xs font-bold border transition-colors duration-700 ${confirmed ? 'bg-emerald-live/20 border-emerald-live text-emerald-live shadow-[0_0_30px_-4px_#10B981]' : 'bg-zinc-800/60 border-white/10 text-zinc-400'}`}>
              <div className="text-center">T2<div className="text-[9px] font-medium">{confirmed ? t('20:30 · 6 pers.', '8:30pm · 6 pax') : t('Libre', 'Free')}</div></div>
            </motion.div>
          </div>
          {tables.map((table) => (
            <div key={table.id} style={{ left: `${table.x}%`, top: `${table.y + 6}%` }} className={`absolute w-[17%] h-[26%] rounded-xl grid place-items-center text-[11px] font-semibold border ${table.s === 'busy' ? 'bg-gold/10 border-gold/40 text-gold' : 'bg-zinc-800/50 border-white/10 text-zinc-500'}`}>{table.id}</div>
          ))}
          {confirmed && (
            <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute bottom-3 left-3 right-3 rounded-lg bg-emerald-live/10 border border-emerald-live/40 px-3 py-2 text-[11px] text-emerald-live">
              + {t('Nueva reserva · Lucía Marín · Terraza 2 · ⚠ alergia al gluten', 'New booking · Lucía Marín · Terrace 2 · ⚠ gluten allergy')}
            </motion.div>
          )}
        </div>
        <div className="mt-3 flex justify-between text-xs">
          <span>{t('Ocupación de hoy', 'Today’s floor occupancy')}</span>
          <span className="text-white font-semibold">{confirmed ? '71%' : '58%'}</span>
        </div>
        <div className="mt-1.5 h-1.5 rounded-full bg-zinc-800 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-gold to-emerald-live transition-all duration-700" style={{ width: confirmed ? '71%' : '58%' }} />
        </div>
      </div>
    </div>
  )
}

function AudioPlayer() {
  const { t } = useLang()
  const [on, setOn] = useState(false)
  return (
    <div className="mt-4 flex items-center gap-3 rounded-xl bg-zinc-950/60 border border-white/10 p-3">
      <button id="audio-play" onClick={() => setOn(!on)} className="h-9 w-9 rounded-full bg-gold text-obsidian grid place-items-center" aria-label={t('Reproducir muestra de voz', 'Play voice sample')}>
        {on ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <div className="flex items-center gap-[3px] h-8 flex-1">
        {Array.from({ length: 36 }).map((_, i) => <i key={i} className={`w-[3px] rounded bg-gold/70 ${on ? 'animate-pulseDot' : ''}`} style={{ height: 6 + Math.abs(Math.sin(i * 1.3)) * 22, animationDelay: `${(i % 8) * 0.12}s` }} />)}
      </div>
      <span className="text-[11px] text-zinc-500">{on ? t('"Buenas noches, restaurante…"', '"Good evening, restaurant…"') : '0:12'}</span>
    </div>
  )
}

export function SiraIntro() {
  const { t } = useLang()
  return (
    <div className="relative">
      <div className="text-center max-w-3xl mx-auto">
        <motion.div {...fade} className="eyebrow-gold">{t('Producto NOOTUS IA · Restauración', 'NOOTUS IA Product · Hospitality')}</motion.div>
        <motion.img {...fade} src="/brand/sira-logo.png" alt="SIRA — Sistema Integral de Reservas y Administración, by NOOTUS IA" className="mx-auto mt-8 w-[220px] sm:w-[280px] drop-shadow-[0_0_40px_rgba(229,195,132,0.25)]" />
        <motion.h2 {...fade} className="h2 mt-10">
          {t(
            <>El ecosistema que <span className="text-champagne">atiende a tus comensales</span> y ordena tu sala en tiempo real</>,
            <>The ecosystem that <span className="text-champagne">serves your guests</span> and orchestrates your floor in real time</>
          )}
        </motion.h2>
        <motion.p {...fade} className="mt-5 text-silver-soft">
          {t(
            'SIRA responde por WhatsApp y teléfono, consulta la disponibilidad real de tu restaurante y registra cada reserva directamente en el panel de tu equipo. Cuando algo requiere criterio humano, lo deriva a una persona.',
            'SIRA answers via WhatsApp and phone, checks live floor availability, and logs confirmed bookings directly into your team’s console. Complex requests seamlessly escalate to your staff.'
          )}
        </motion.p>
        <motion.div {...fade} className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a id="sira-demo" href="#contacto" className="btn-gold">{t('Solicitar demo de SIRA', 'Request SIRA demo')}</a>
          <a id="sira-sim" href="#simulador" className="btn-ghost">{t('Probar el simulador', 'Try simulator')}</a>
        </motion.div>
      </div>
      <div className="mt-14"><LiveDemo /></div>
    </div>
  )
}

export function SiraProblem() {
  const { t } = useLang()
  const bad = [
    [PhoneMissed, t('Teléfono sonando sin parar en pleno servicio', 'Phone constantly ringing during peak rush')],
    [FileSpreadsheet, t('Libreta de papel o Excel desactualizado', 'Paper ledger or outdated spreadsheets')],
    [MessageSquareWarning, t('WhatsApps acumulados durante horas', 'Unanswered WhatsApp queues piling up')],
    [UserX, t('Clientes perdidos y faltas sin confirmar', 'Lost walk-ins and unconfirmed no-shows')],
  ] as const
  const good = [
    [Zap, t('Respuesta inmediata a cualquier hora', 'Instant answering 24/7 across all channels')],
    [DatabaseZap, t('Validación contra la disponibilidad real', 'Real-time sync with floor table availability')],
    [BellRing, t('Recordatorios automáticos para reducir faltas', 'Automated reminders to cut down no-shows')],
    [LayoutDashboard, t('Sala visible y organizada para tu equipo', 'Crystal-clear floor visualizer for your maître')],
  ] as const

  return (
    <div id="sira-reto" className="mt-28 scroll-mt-28">
      <SectionHead gold eyebrow={t('El reto operativo', 'The operational challenge')} title={t('Del caos de sala a la era SIRA', 'From floor chaos to the SIRA era')} />
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div {...fade} className="glass p-7 !border-red-500/20">
          <h3 className="flex items-center gap-2 text-lg font-bold text-white"><X className="text-red-400" /> {t('La operación tradicional', 'Traditional floor operation')}</h3>
          <ul className="mt-5 space-y-4">{bad.map(([I, text]) => <li key={text} className="flex gap-3 items-start"><I size={20} className="text-red-400/80 mt-0.5 shrink-0" /><span>{text}</span></li>)}</ul>
        </motion.div>
        <motion.div {...fade} transition={{ delay: 0.1, duration: 0.55 }} className="glass p-7 !border-gold/30 shadow-[0_0_60px_-20px_rgba(229,195,132,0.35)]">
          <h3 className="flex items-center gap-2 text-lg font-bold text-white"><Check className="text-emerald-live" /> {t('Con SIRA', 'With SIRA')}</h3>
          <ul className="mt-5 space-y-4">{good.map(([I, text]) => <li key={text} className="flex gap-3 items-start"><I size={20} className="text-gold mt-0.5 shrink-0" /><span className="text-zinc-200">{text}</span></li>)}</ul>
        </motion.div>
      </div>
    </div>
  )
}

export function SiraAgent() {
  const { t } = useLang()
  const channels = [
    {
      I: MessageCircle,
      t: 'WhatsApp Business',
      s: t('Canal principal', 'Primary channel'),
      d: t('Responde consultas, registra reservas y envía confirmaciones y recordatorios.', 'Answers queries, reserves tables, and delivers rich confirmation passes.'),
    },
    {
      I: PhoneCall,
      t: t('Voz natural', 'Natural Voice AI'),
      s: t('Llamadas telefónicas', 'Inbound telephony'),
      d: t('Atiende llamadas con una voz cálida y captura la solicitud de forma estructurada.', 'Warm conversational voice that gathers party size, time, and special requests.'),
      audio: true,
    },
    {
      I: Globe,
      t: t('Chat web', 'Web widget'),
      s: t('Integrable', 'Embeddable'),
      d: t('Un canal directo dentro del sitio web de tu restaurante.', 'Direct conversational booking channel right on your website.'),
    },
  ]
  const steps = [
    [Ear, t('Comprende la solicitud', 'Natural intent extraction'), t('Personas, hora, preferencias de área, alergias y eventos especiales.', 'Guests, timeslot, seating area preferences, dietary notes, and private events.')],
    [DatabaseZap, t('Valida contra tu operación real', 'Live operational validation'), t('Mesas disponibles, atributos y fotos de áreas, menú vigente y políticas editables.', 'Live table inventory, area attributes & photos, active menu, and editable policies.')],
    [UserCheck, t('Confirma, recupera o deriva', 'Confirm, recover, or escalate'), t('Solo confirma lo aprobado, envía recordatorios para recuperar reservas pendientes y deriva casos complejos a tu equipo.', 'Zero-hallucination confirmations, automated recovery reminders, and instant handoff to staff.')],
  ] as const

  return (
    <div id="sira-agente" className="mt-28 scroll-mt-28">
      <SectionHead
        gold
        eyebrow={t('Agente omnicanal', 'Omnichannel agent')}
        title={t('Un solo agente, todos los canales', 'One central brain, all your guest channels')}
        sub={t(
          'Tus comensales escriben o llaman por donde ya lo hacen. SIRA responde con la información que tú apruebas.',
          'Guests message or call on their favorite apps. SIRA answers with your verified policies and real-time floor availability.'
        )}
      />
      <div className="grid md:grid-cols-3 gap-5">
        {channels.map(({ I, t: title, s, d, audio }, i) => (
          <motion.article key={title} {...fade} transition={{ delay: i * 0.1, duration: 0.5 }} className="glass p-6 hover:border-gold/40 hover:-translate-y-1 transition">
            <div className="h-11 w-11 rounded-xl bg-gold/10 border border-gold/30 grid place-items-center text-gold"><I size={22} /></div>
            <h3 className="mt-4 font-bold text-white">{title}</h3>
            <div className="text-xs text-emerald-live mt-0.5">{s}</div>
            <p className="mt-3 text-sm">{d}</p>
            {audio && <AudioPlayer />}
          </motion.article>
        ))}
      </div>
      <motion.div {...fade} className="mt-10 glass p-7 sm:p-10 !border-gold/20 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative flex items-center gap-3"><ShieldCheck className="text-gold" /><span className="eyebrow-gold">{t('Motor de NOOTUS IA', 'Powered by NOOTUS IA')}</span></div>
        <h3 className="relative mt-3 font-display text-2xl sm:text-3xl font-semibold text-white">{t('Respuestas basadas en fuentes aprobadas', 'Deterministic, verified answers only')}</h3>
        <div className="relative mt-8 grid md:grid-cols-3 gap-5">
          {steps.map(([I, title, d], i) => (
            <div key={title} className="rounded-xl bg-zinc-950/50 border border-white/10 p-5">
              <div className="flex items-center gap-2 text-gold text-sm font-bold"><span className="h-6 w-6 rounded-full border border-gold/50 grid place-items-center text-xs">{i + 1}</span><I size={16} /></div>
              <div className="mt-3 font-semibold text-white">{title}</div><div className="text-sm mt-1">{d}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

type PanelCat = 'all' | 'floor' | 'ops' | 'growth'

export function SiraPanel() {
  const { t } = useLang()
  const [cat, setCat] = useState<PanelCat>('all')

  const tabs: { id: PanelCat; label: string }[] = [
    { id: 'all', label: t('Todas las funciones', 'All features') },
    { id: 'floor', label: t('Sala y Reservas', 'Floor & Bookings') },
    { id: 'ops', label: t('Menú y Operación', 'Menu & Operations') },
    { id: 'growth', label: t('Métricas y Extras', 'Metrics & Add-ons') },
  ]

  const items = [
    {
      cat: 'floor' as const,
      I: Armchair,
      title: t('Plano interactivo y unión de mesas', 'Interactive floorplan & table merging'),
      d: t(
        'Arrastra mesas con ajuste a cuadrícula, zoom y unión o separación de mesas en tiempo real, sin recargar la página.',
        'Drag-and-drop floorplan with grid snap, zoom, and instant table merge/unmerge with zero page reloads.'
      ),
      tags: [t('Cuadrícula + Zoom', 'Grid + Zoom'), t('Unión en vivo', 'Live merge')],
      span: 'md:col-span-2',
    },
    {
      cat: 'floor' as const,
      I: Camera,
      title: t('Áreas con atributos y fotos', 'Areas with attributes & photo gallery'),
      d: t(
        'Clasifica zonas (terraza, accesible, pet friendly, clima o etiquetas libres) y sube hasta 8 fotos por área que el agente consulta para describir el espacio.',
        'Tag seating zones (terrace, accessible, pet friendly, climate, or custom tags) and upload up to 8 photos per area that the AI uses to describe spaces.'
      ),
      tags: [t('Etiquetas libres', 'Custom tags'), t('Hasta 8 fotos/área', 'Up to 8 photos/area')],
      span: '',
    },
    {
      cat: 'floor' as const,
      I: CalendarX2,
      title: t('Reservas y cancelación con motivo', 'Bookings & reasoned cancellations'),
      d: t(
        'Control en vivo de llegadas y cancelación individual o masiva (ej. cierre de emergencia por fecha u horario) con registro de motivo y aviso por WhatsApp o correo.',
        'Live arrival tracking plus single or bulk cancellations (e.g., emergency closures by date/time) with reason logs and quick WhatsApp/email notices.'
      ),
      tags: [t('Única y masiva', 'Single & bulk'), t('Avisos rápidos', 'Quick notices')],
      span: '',
    },
    {
      cat: 'ops' as const,
      I: UtensilsCrossed,
      title: t('Menú dinámico, carta QR y reglas', 'Dynamic menu, QR card & food rules'),
      d: t(
        'Agrega platillos con fotos, alérgenos y reglas de alimentos editables. Si un platillo se agota, se oculta al instante en tu carta QR pública y el agente deja de ofrecerlo.',
        'Add dishes with photos, allergens, and editable dietary rules. Mark items sold out to update your public QR menu and AI responses immediately.'
      ),
      tags: [t('Carta pública QR', 'Public QR menu'), t('Alérgenos', 'Allergens')],
      span: 'md:col-span-2',
    },
    {
      cat: 'ops' as const,
      I: ScrollText,
      title: t('Políticas, horarios y eventos', 'Policies, hours & private events'),
      d: t(
        'Edita horarios, tolerancias, reglas de servicio y gestiona cotizaciones de eventos grandes desde el panel; el agente adopta los cambios al momento.',
        'Edit business hours, grace periods, house policies, and private event inquiries right from the console—the AI adapts immediately.'
      ),
      tags: [t('Sin tocar código', 'No-code updates')],
      span: '',
    },
    {
      cat: 'ops' as const,
      I: Hand,
      title: t('Control humano y roles de equipo', '1-Click takeover & team roles'),
      d: t(
        'Supervisa cualquier conversación en vivo, interviene con un clic y asigna permisos por rol para anfitriones, gerencia y administración.',
        'Monitor active chats, step in with one click, and assign granular role permissions for hosts, managers, and admins.'
      ),
      tags: [t('Permisos por rol', 'Role-based access')],
      span: '',
    },
    {
      cat: 'growth' as const,
      I: BarChart3,
      title: t('Métricas en vivo y reservas recuperadas', 'Live metrics & recovered bookings'),
      d: t(
        'Dashboard con filtros, ocupación actual, total de reservas del día transcurrido, reservas fuera de horario y conteo de reservas recuperadas por recordatorios.',
        'Filtered executive dashboard showing live occupancy, same-day booking progress, after-hours bookings, and bookings recovered via automated reminders.'
      ),
      tags: [t('Fuera de horario', 'After-hours'), t('Recuperadas', 'Recovered')],
      span: '',
    },
    {
      cat: 'growth' as const,
      I: Star,
      title: t('Calificaciones QR y protección de reputación', 'QR ratings & reputation shield'),
      d: t(
        'Genera tarjetas QR imprimibles en mesa y envía encuestas por correo sin pagar plantillas 24h de WhatsApp. Reseñas de 4–5★ invitan a Google Maps; 1–3★ van a tu buzón privado.',
        'Generate printable table QR cards and send email surveys with zero WhatsApp 24h template fees. 4–5★ reviews invite Google Maps; 1–3★ route privately to management.'
      ),
      badge: t('Función Extra', 'Add-on'),
      tags: [t('QR gratuito en mesa', 'Free table QR'), t('Filtro 1–3★ interno', 'Private 1–3★ inbox')],
      span: 'md:col-span-2',
    },
    {
      cat: 'growth' as const,
      I: Crown,
      title: t('CRM de clientes frecuentes y VIP', 'Frequent & VIP guest CRM'),
      d: t(
        'Historial de visitas, alergias registradas, preferencias de mesa y notas especiales por comensal para ofrecer una experiencia personalizada.',
        'Visit history, recorded allergies, preferred seating, and special notes per guest to deliver memorable hospitality.'
      ),
      tags: [t('Historial y alergias', 'History & allergies')],
      span: '',
    },
    {
      cat: 'growth' as const,
      I: Coins,
      title: t('Sistema de créditos y funciones modulares', 'Credits & modular add-ons'),
      d: t(
        'Desbloquea funciones extra a demanda con tus créditos conforme crece tu operación, con saldo en vivo e historial transparente de movimientos.',
        'Unlock extra capabilities on demand using credits as your restaurant grows, with live balance tracking and a transparent ledger.'
      ),
      badge: t('Escalable', 'Modular'),
      tags: [t('Pago por uso', 'Pay as you grow')],
      span: 'md:col-span-2',
    },
    {
      cat: 'floor' as const,
      I: CalendarCheck,
      title: t('Confirmaciones y recordatorios automáticos', 'Automated confirmations & reminders'),
      d: t(
        'Reduce ausencias (no-shows) con recordatorios programados y seguimientos automáticos para completar reservaciones que quedaron pendientes.',
        'Cut down no-shows with scheduled reminders and automated follow-ups that rescue incomplete booking requests.'
      ),
      tags: [t('Menos no-shows', 'Fewer no-shows')],
      span: '',
    },
  ]

  const visible = cat === 'all' ? items : items.filter((item) => item.cat === cat)

  return (
    <div id="sira-panel" className="mt-28 scroll-mt-28">
      <SectionHead
        gold
        eyebrow={t('Panel administrativo y módulos', 'Administrative console & modules')}
        title={t('Todo lo que SIRA hace por tu restaurante', 'Everything SIRA does for your restaurant')}
        sub={t(
          'Desde el plano de mesas con fotos y carta QR hasta cancelaciones masivas, métricas de recuperación y protección de reseñas.',
          'From interactive floorplans with area photos and QR menus to bulk cancellations, recovery metrics, and review protection.'
        )}
      />

      {/* Filtros por categoría */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        {tabs.map((tab) => {
          const active = cat === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCat(tab.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition border ${
                active
                  ? 'border-gold bg-gold text-obsidian shadow-[0_0_24px_-6px_rgba(229,195,132,0.55)]'
                  : 'border-white/15 bg-zinc-950/70 text-silver-soft hover:border-gold/40 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <motion.div layout className="grid md:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {visible.map(({ I, title, d, span, badge, tags }, i) => (
            <motion.article
              layout
              key={title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ delay: i * 0.03, duration: 0.35 }}
              className={`glass p-6 group hover:border-gold/40 transition flex flex-col ${cat === 'all' ? span : ''}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="h-11 w-11 rounded-xl bg-gold/10 border border-gold/25 grid place-items-center text-gold group-hover:scale-105 transition">
                  <I size={21} />
                </div>
                {badge && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                    <Sparkles size={10} /> {badge}
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-bold text-white text-base">{title}</h3>
              <p className="mt-2 text-sm text-silver-soft leading-relaxed">{d}</p>
              {tags && tags.length > 0 && (
                <div className="mt-auto pt-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
