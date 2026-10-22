import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MessageCircle, CheckCheck, Mic, Radio, PhoneCall, Globe, Play, Pause, ShieldCheck, Ear, DatabaseZap, UserCheck,
  CalendarCheck, Armchair, UtensilsCrossed, Crown, Hand, BarChart3, PhoneMissed, FileSpreadsheet, MessageSquareWarning, UserX, Zap, BellRing, LayoutDashboard, X, Check } from 'lucide-react'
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
    <div className="mt-28">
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
    [Ear, t('Comprende la solicitud', 'Natural intent extraction'), t('Personas, hora, zona y alergias.', 'Guests, timeslot, seating zone, and dietary notes.')],
    [DatabaseZap, t('Valida contra datos reales', 'Live availability validation'), t('Disponibilidad autorizada por tu restaurante.', 'Deterministic check against authorized floor tables.')],
    [UserCheck, t('Confirma o deriva', 'Book or human handoff'), t('Solo confirma lo que el sistema aceptó; lo demás pasa a tu equipo.', 'Guaranteed zero-hallucination confirmations; edge cases escalate.')],
  ] as const

  return (
    <div id="sira-agente" className="mt-28">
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

export function SiraPanel() {
  const { t } = useLang()
  const items = [
    [CalendarCheck, t('Gestión de reservas', 'Live booking management'), t('Vista de calendario con estados en vivo.', 'Real-time schedule with arrival status and table sync.'), 'md:col-span-2'],
    [Armchair, t('Control de aforo y zonas', 'Floor & zone controls'), t('Bloquea terrazas o salones privados con un clic.', 'Lock private rooms or outdoor terraces with a single click.'), ''],
    [UtensilsCrossed, t('Menú dinámico', 'Dynamic menu sync'), t('Si un platillo se agota, se marca y el agente deja de ofrecerlo.', 'Mark 86’d items so the AI stops recommending them instantly.'), ''],
    [Crown, t('Clientes frecuentes', 'Guest VIP profiles'), t('Historial, notas especiales y alergias por comensal.', 'Past visits, anniversary notes, and recurring preferences.'), ''],
    [Hand, t('Control humano en un clic', '1-Click human takeover'), t('Supervisa e interviene en cualquier conversación.', 'Monitor active chats or phone calls and step in anytime.'), ''],
    [BarChart3, t('Analítica por canal', 'Acquisition analytics'), t('De dónde llegan tus comensales y cómo se comporta la demanda.', 'Understand booking channels and table turn rates over time.'), 'md:col-span-3 lg:col-span-1'],
  ] as const

  return (
    <div id="sira-panel" className="mt-28">
      <SectionHead
        gold
        eyebrow={t('Panel administrativo', 'Administrative console')}
        title={t('Tu equipo con control total de la sala', 'Complete operational control for your floor team')}
        sub={t(
          'Gerencia y anfitriones ven cada reserva aparecer en el plano en cuanto se registra.',
          'Maîtres and floor managers watch every booking populate their floorplan in real time.'
        )}
      />
      <div className="grid md:grid-cols-3 gap-5">
        {items.map(([I, title, d, span], i) => (
          <motion.article key={title} {...fade} transition={{ delay: i * 0.07, duration: 0.5 }} className={`glass p-6 group hover:border-gold/40 transition ${span}`}>
            <I size={24} className="text-gold group-hover:scale-110 transition" />
            <h3 className="mt-4 font-bold text-white">{title}</h3>
            <p className="mt-2 text-sm">{d}</p>
            {i === 0 && (
              <div className="mt-5 flex gap-2 flex-wrap text-[11px]">
                {[
                  [t('20:00 · 4 pers.', '8:00pm · 4 pax'), 'text-emerald-live border-emerald-live/40'],
                  [t('20:30 · 6 pers.', '8:30pm · 6 pax'), 'text-gold border-gold/40'],
                  [t('21:15 · 2 pers.', '9:15pm · 2 pax'), 'text-zinc-400 border-white/15'],
                  [t('22:00 · 8 pers.', '10:00pm · 8 pax'), 'text-emerald-live border-emerald-live/40'],
                ].map(([x, c]) => (
                  <span key={x} className={`rounded-full border px-3 py-1 ${c}`}>{x}</span>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  )
}
