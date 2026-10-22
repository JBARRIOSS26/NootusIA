import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MessageCircle, CheckCheck, Mic, Radio, PhoneCall, Globe, Play, Pause, ShieldCheck, Ear, DatabaseZap, UserCheck,
  CalendarCheck, Armchair, UtensilsCrossed, Crown, Hand, BarChart3, PhoneMissed, FileSpreadsheet, MessageSquareWarning, UserX, Zap, BellRing, LayoutDashboard, X, Check } from 'lucide-react'
import { SectionHead, fade } from './Sections'

const chat = [
  { from: 'user', t: 'Hola, ¿tienen mesa para 6 en terraza hoy a las 20:30? Una persona es celíaca.' },
  { from: 'bot', t: 'Buenas noches 👋 Tengo disponible la Terraza 2 a las 20:30 para 6 personas y contamos con opciones sin gluten. ¿A nombre de quién registro la reserva?' },
  { from: 'user', t: 'A nombre de Lucía Marín.' },
  { from: 'bot', t: '✅ Listo: Lucía Marín · 6 personas · 20:30 · Terraza 2. Dejé la nota de alergia para cocina y te enviaré un recordatorio.' },
]
const tables = [
  { id: 'M1', x: 8, y: 12, s: 'busy' }, { id: 'M2', x: 30, y: 12, s: 'busy' }, { id: 'M3', x: 52, y: 12, s: 'free' },
  { id: 'M4', x: 8, y: 48, s: 'free' }, { id: 'M5', x: 30, y: 48, s: 'busy' }, { id: 'M6', x: 52, y: 48, s: 'free' },
]

function LiveDemo() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s >= chat.length + 3 ? 0 : s + 1)), 1900)
    return () => clearInterval(id)
  }, [])
  const confirmed = step >= chat.length
  return (
    <div className="grid lg:grid-cols-2 gap-6 items-stretch">
      <div className="glass !bg-black/50 !border-gold/15 p-4 sm:p-5 flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-black border border-gold/40 grid place-items-center"><img src="/brand/sira-mark.png" alt="" className="h-5" /></div>
            <div><div className="text-sm font-semibold text-white">SIRA · Agente</div><div className="text-[11px] text-emerald-live">● en línea</div></div>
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
          {step < chat.length && step % 2 === 1 && <div className="text-xs text-zinc-500 animate-pulse">SIRA escribiendo…</div>}
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-zinc-900/70 border border-white/10 px-3 py-2 text-xs text-zinc-500"><Mic size={14} /> También atiende llamadas con voz natural</div>
      </div>

      <div className="glass !bg-black/50 !border-gold/15 p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="text-sm font-semibold text-white">Panel de Sala SIRA</div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-live"><Radio size={12} className="animate-pulseDot" /> EN VIVO</div>
        </div>
        <div className="relative mt-4 h-[300px] rounded-xl border border-white/5 bg-zinc-950/60 overflow-hidden">
          <div className="absolute top-2 left-3 text-[10px] uppercase tracking-widest text-zinc-600">Salón principal</div>
          <div className="absolute right-0 top-0 bottom-0 w-[32%] border-l border-dashed border-gold/30 bg-gold/[0.03]">
            <div className="absolute top-2 left-3 text-[10px] uppercase tracking-widest text-gold/70">Terraza</div>
            <motion.div animate={confirmed ? { scale: [1, 1.08, 1] } : {}} className={`absolute left-1/2 -translate-x-1/2 top-[34%] w-20 h-20 rounded-2xl grid place-items-center text-xs font-bold border transition-colors duration-700 ${confirmed ? 'bg-emerald-live/20 border-emerald-live text-emerald-live shadow-[0_0_30px_-4px_#10B981]' : 'bg-zinc-800/60 border-white/10 text-zinc-400'}`}>
              <div className="text-center">T2<div className="text-[9px] font-medium">{confirmed ? '20:30 · 6 pers.' : 'Libre'}</div></div>
            </motion.div>
          </div>
          {tables.map((t) => (
            <div key={t.id} style={{ left: `${t.x}%`, top: `${t.y + 6}%` }} className={`absolute w-[17%] h-[26%] rounded-xl grid place-items-center text-[11px] font-semibold border ${t.s === 'busy' ? 'bg-gold/10 border-gold/40 text-gold' : 'bg-zinc-800/50 border-white/10 text-zinc-500'}`}>{t.id}</div>
          ))}
          {confirmed && <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute bottom-3 left-3 right-3 rounded-lg bg-emerald-live/10 border border-emerald-live/40 px-3 py-2 text-[11px] text-emerald-live">
            + Nueva reserva · Lucía Marín · Terraza 2 · ⚠ alergia al gluten
          </motion.div>}
        </div>
        <div className="mt-3 flex justify-between text-xs"><span>Ocupación de hoy</span><span className="text-white font-semibold">{confirmed ? '71%' : '58%'}</span></div>
        <div className="mt-1.5 h-1.5 rounded-full bg-zinc-800 overflow-hidden"><div className="h-full bg-gradient-to-r from-gold to-emerald-live transition-all duration-700" style={{ width: confirmed ? '71%' : '58%' }} /></div>
      </div>
    </div>
  )
}

function AudioPlayer() {
  const [on, setOn] = useState(false)
  return (
    <div className="mt-4 flex items-center gap-3 rounded-xl bg-zinc-950/60 border border-white/10 p-3">
      <button id="audio-play" onClick={() => setOn(!on)} className="h-9 w-9 rounded-full bg-gold text-obsidian grid place-items-center" aria-label="Reproducir muestra de voz">{on ? <Pause size={16} /> : <Play size={16} />}</button>
      <div className="flex items-center gap-[3px] h-8 flex-1">
        {Array.from({ length: 36 }).map((_, i) => <i key={i} className={`w-[3px] rounded bg-gold/70 ${on ? 'animate-pulseDot' : ''}`} style={{ height: 6 + Math.abs(Math.sin(i * 1.3)) * 22, animationDelay: `${(i % 8) * 0.12}s` }} />)}
      </div>
      <span className="text-[11px] text-zinc-500">{on ? '"Buenas noches, restaurante…"' : '0:12'}</span>
    </div>
  )
}

export function SiraIntro() {
  return (
    <div className="relative">
      <div className="text-center max-w-3xl mx-auto">
        <motion.div {...fade} className="eyebrow-gold">Producto NOOTUS IA · Restauración</motion.div>
        <motion.img {...fade} src="/brand/sira-logo.png" alt="SIRA — Sistema Integral de Reservas y Administración, by NOOTUS IA" className="mx-auto mt-8 w-[220px] sm:w-[280px] drop-shadow-[0_0_40px_rgba(229,195,132,0.25)]" />
        <motion.h2 {...fade} className="h2 mt-10">
          El ecosistema que <span className="text-champagne">atiende a tus comensales</span> y ordena tu sala en tiempo real
        </motion.h2>
        <motion.p {...fade} className="mt-5 text-silver-soft">
          SIRA responde por WhatsApp y teléfono, consulta la disponibilidad real de tu restaurante y registra cada reserva directamente en el panel de tu equipo. Cuando algo requiere criterio humano, lo deriva a una persona.
        </motion.p>
        <motion.div {...fade} className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a id="sira-demo" href="#contacto" className="btn-gold">Solicitar demo de SIRA</a>
          <a id="sira-sim" href="#simulador" className="btn-ghost">Probar el simulador</a>
        </motion.div>
      </div>
      <div className="mt-14"><LiveDemo /></div>
    </div>
  )
}

export function SiraProblem() {
  const bad = [[PhoneMissed, 'Teléfono sonando sin parar en pleno servicio'], [FileSpreadsheet, 'Libreta de papel o Excel desactualizado'], [MessageSquareWarning, 'WhatsApps acumulados durante horas'], [UserX, 'Clientes perdidos y faltas sin confirmar']] as const
  const good = [[Zap, 'Respuesta inmediata a cualquier hora'], [DatabaseZap, 'Validación contra la disponibilidad real'], [BellRing, 'Recordatorios automáticos para reducir faltas'], [LayoutDashboard, 'Sala visible y organizada para tu equipo']] as const
  return (
    <div className="mt-28">
      <SectionHead gold eyebrow="El reto operativo" title="Del caos de sala a la era SIRA" />
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div {...fade} className="glass p-7 !border-red-500/20">
          <h3 className="flex items-center gap-2 text-lg font-bold text-white"><X className="text-red-400" /> La operación tradicional</h3>
          <ul className="mt-5 space-y-4">{bad.map(([I, t]) => <li key={t} className="flex gap-3 items-start"><I size={20} className="text-red-400/80 mt-0.5 shrink-0" /><span>{t}</span></li>)}</ul>
        </motion.div>
        <motion.div {...fade} transition={{ delay: 0.1, duration: 0.55 }} className="glass p-7 !border-gold/30 shadow-[0_0_60px_-20px_rgba(229,195,132,0.35)]">
          <h3 className="flex items-center gap-2 text-lg font-bold text-white"><Check className="text-emerald-live" /> Con SIRA</h3>
          <ul className="mt-5 space-y-4">{good.map(([I, t]) => <li key={t} className="flex gap-3 items-start"><I size={20} className="text-gold mt-0.5 shrink-0" /><span className="text-zinc-200">{t}</span></li>)}</ul>
        </motion.div>
      </div>
    </div>
  )
}

export function SiraAgent() {
  const channels = [
    { I: MessageCircle, t: 'WhatsApp Business', s: 'Canal principal', d: 'Responde consultas, registra reservas y envía confirmaciones y recordatorios.' },
    { I: PhoneCall, t: 'Voz natural', s: 'Llamadas telefónicas', d: 'Atiende llamadas con una voz cálida y captura la solicitud de forma estructurada.', audio: true },
    { I: Globe, t: 'Chat web', s: 'Integrable', d: 'Un canal directo dentro del sitio web de tu restaurante.' },
  ]
  const steps = [[Ear, 'Comprende la solicitud', 'Personas, hora, zona y alergias.'], [DatabaseZap, 'Valida contra datos reales', 'Disponibilidad autorizada por tu restaurante.'], [UserCheck, 'Confirma o deriva', 'Solo confirma lo que el sistema aceptó; lo demás pasa a tu equipo.']] as const
  return (
    <div id="sira-agente" className="mt-28">
      <SectionHead gold eyebrow="Agente omnicanal" title="Un solo agente, todos los canales" sub="Tus comensales escriben o llaman por donde ya lo hacen. SIRA responde con la información que tú apruebas." />
      <div className="grid md:grid-cols-3 gap-5">
        {channels.map(({ I, t, s, d, audio }, i) => (
          <motion.article key={t} {...fade} transition={{ delay: i * 0.1, duration: 0.5 }} className="glass p-6 hover:border-gold/40 hover:-translate-y-1 transition">
            <div className="h-11 w-11 rounded-xl bg-gold/10 border border-gold/30 grid place-items-center text-gold"><I size={22} /></div>
            <h3 className="mt-4 font-bold text-white">{t}</h3>
            <div className="text-xs text-emerald-live mt-0.5">{s}</div>
            <p className="mt-3 text-sm">{d}</p>
            {audio && <AudioPlayer />}
          </motion.article>
        ))}
      </div>
      <motion.div {...fade} className="mt-10 glass p-7 sm:p-10 !border-gold/20 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative flex items-center gap-3"><ShieldCheck className="text-gold" /><span className="eyebrow-gold">Motor de NOOTUS IA</span></div>
        <h3 className="relative mt-3 font-display text-2xl sm:text-3xl font-semibold text-white">Respuestas basadas en fuentes aprobadas</h3>
        <div className="relative mt-8 grid md:grid-cols-3 gap-5">
          {steps.map(([I, t, d], i) => (
            <div key={t} className="rounded-xl bg-zinc-950/50 border border-white/10 p-5">
              <div className="flex items-center gap-2 text-gold text-sm font-bold"><span className="h-6 w-6 rounded-full border border-gold/50 grid place-items-center text-xs">{i + 1}</span><I size={16} /></div>
              <div className="mt-3 font-semibold text-white">{t}</div><div className="text-sm mt-1">{d}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export function SiraPanel() {
  const items = [[CalendarCheck, 'Gestión de reservas', 'Vista de calendario con estados en vivo.', 'md:col-span-2'], [Armchair, 'Control de aforo y zonas', 'Bloquea terrazas o salones privados con un clic.', ''], [UtensilsCrossed, 'Menú dinámico', 'Si un platillo se agota, se marca y el agente deja de ofrecerlo.', ''], [Crown, 'Clientes frecuentes', 'Historial, notas especiales y alergias por comensal.', ''], [Hand, 'Control humano en un clic', 'Supervisa e interviene en cualquier conversación.', ''], [BarChart3, 'Analítica por canal', 'De dónde llegan tus comensales y cómo se comporta la demanda.', 'md:col-span-3 lg:col-span-1']] as const
  return (
    <div id="sira-panel" className="mt-28">
      <SectionHead gold eyebrow="Panel administrativo" title="Tu equipo con control total de la sala" sub="Gerencia y anfitriones ven cada reserva aparecer en el plano en cuanto se registra." />
      <div className="grid md:grid-cols-3 gap-5">
        {items.map(([I, t, d, span], i) => (
          <motion.article key={t} {...fade} transition={{ delay: i * 0.07, duration: 0.5 }} className={`glass p-6 group hover:border-gold/40 transition ${span}`}>
            <I size={24} className="text-gold group-hover:scale-110 transition" />
            <h3 className="mt-4 font-bold text-white">{t}</h3>
            <p className="mt-2 text-sm">{d}</p>
            {i === 0 && <div className="mt-5 flex gap-2 flex-wrap text-[11px]">{[['20:00 · 4 pers.', 'text-emerald-live border-emerald-live/40'], ['20:30 · 6 pers.', 'text-gold border-gold/40'], ['21:15 · 2 pers.', 'text-zinc-400 border-white/15'], ['22:00 · 8 pers.', 'text-emerald-live border-emerald-live/40']].map(([x, c]) => <span key={x} className={`rounded-full border px-3 py-1 ${c}`}>{x}</span>)}</div>}
          </motion.article>
        ))}
      </div>
    </div>
  )
}
