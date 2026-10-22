import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cpu, Send, Loader2, Database } from 'lucide-react'
import { SectionHead } from './Sections'

const prompts = [
  { q: 'Mesa para 4 hoy a las 9pm en terraza', steps: ['Extrayendo datos: personas=4, hora=21:00, zona=terraza', 'Consultando disponibilidad real…', 'Apartando Terraza 3 en el sistema'],
    a: '¡Perfecto! 🌙 Tengo la Terraza 3 disponible hoy a las 21:00 para 4 personas. ¿A nombre de quién la registro?',
    payload: { intent: 'booking.create', pax: 4, time: '21:00', zone: 'terrace', table: 'T3', status: 'HOLD', source: 'live_availability' } },
  { q: '¿Tienen opciones sin gluten?', steps: ['Intención: consulta de alérgenos', 'Consultando menú aprobado por el restaurante…', 'Excluyendo platillos agotados'],
    a: 'Sí 🌾 Tenemos 7 entradas y 5 platos fuertes sin gluten. ¿Quieres que agregue la nota de alergia a tu reserva?',
    payload: { intent: 'menu.allergen_query', allergen: 'gluten', dishes_available: 12, sold_out_excluded: 2, source: 'approved_menu' } },
  { q: 'Cotizar evento privado de 25 personas', steps: ['Intención: evento privado, personas=25', 'Verificando salón privado y calendario…', 'Derivando a gerencia con ficha preparada'],
    a: 'Con gusto 🥂 Nuestro salón privado recibe hasta 30 personas. Para darte una cotización exacta, una persona de gerencia te contactará hoy mismo. ¿Qué fecha tienes en mente?',
    payload: { intent: 'event.quote', pax: 25, room: 'private_room', handoff: 'manager', priority: 'high', status: 'PENDING_HUMAN' } },
]

export function Simulator() {
  const [sel, setSel] = useState<number | null>(null)
  const [stage, setStage] = useState(0) // 0 idle,1-3 processing,4 done
  const run = (i: number) => {
    setSel(i); setStage(1)
    ;[1, 2, 3].forEach((n) => setTimeout(() => setStage(n), n * 650))
    setTimeout(() => setStage(4), 2400)
  }
  const p = sel !== null ? prompts[sel] : null
  return (
    <div id="simulador" className="mt-28 scroll-mt-28">
      <SectionHead gold eyebrow="Laboratorio en vivo" title="Pon a prueba a SIRA" sub="Elige un mensaje de prueba y observa cómo se procesa y qué información llega al panel. Datos de un restaurante ficticio." />
      <div className="glass p-5 sm:p-8 !border-gold/15">
        <div className="flex flex-wrap gap-3">
          {prompts.map((x, i) => (
            <button key={x.q} id={`sim-prompt-${i + 1}`} onClick={() => run(i)} disabled={stage > 0 && stage < 4}
              className={`rounded-full border px-4 py-2 text-sm transition disabled:opacity-50 ${sel === i ? 'border-gold bg-gold/10 text-gold' : 'border-white/15 text-zinc-300 hover:border-gold/50'}`}>{x.q}</button>
          ))}
        </div>
        <div className="mt-6 grid lg:grid-cols-2 gap-5 min-h-[300px]">
          <div className="rounded-xl bg-zinc-950/70 border border-white/10 p-4 font-mono text-xs">
            <div className="flex items-center gap-2 text-zinc-500 mb-3"><Cpu size={14} /> nootus-ia · sira-engine</div>
            {!p && <p className="text-zinc-600">$ esperando consulta…</p>}
            {p && p.steps.map((s, i) => stage > i && (
              <motion.div key={s} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 py-1 text-zinc-300">
                {stage === i + 1 ? <Loader2 size={12} className="animate-spin text-gold" /> : <span className="text-emerald-live">✓</span>} {s}
              </motion.div>
            ))}
            <AnimatePresence>{stage === 4 && p && (
              <motion.pre initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-3 rounded-lg bg-black/50 text-emerald-live overflow-x-auto">
                <div className="flex items-center gap-2 text-zinc-500 mb-2"><Database size={12} /> payload → panel SIRA</div>{JSON.stringify(p.payload, null, 2)}
              </motion.pre>)}</AnimatePresence>
          </div>
          <div className="rounded-xl bg-[#0b141a] border border-white/10 p-4 flex flex-col">
            <div className="text-xs text-zinc-500 pb-3 border-b border-white/10">WhatsApp · SIRA</div>
            <div className="flex-1 py-4 space-y-3 text-sm">
              {p && <div className="flex justify-end"><div className="bg-emerald-deep/80 text-white rounded-2xl rounded-br-sm px-3.5 py-2 max-w-[85%]">{p.q}</div></div>}
              {p && stage > 0 && stage < 4 && <div className="text-xs text-zinc-500 animate-pulse">procesando…</div>}
              {p && stage === 4 && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-zinc-800 text-zinc-100 rounded-2xl rounded-bl-sm px-3.5 py-2 max-w-[85%]">{p.a}</motion.div>}
              {!p && <p className="text-zinc-600 text-center pt-16">Elige un mensaje para comenzar</p>}
            </div>
            <div className="flex items-center justify-between rounded-full bg-zinc-900 px-4 py-2 text-xs text-zinc-600">Escribe un mensaje <Send size={14} /></div>
          </div>
        </div>
      </div>
    </div>
  )
}

const fmt = (n: number) => new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 }).format(n)

function Slider({ id, label, v, set, min, max, step, prefix = '' }: { id: string; label: string; v: number; set: (n: number) => void; min: number; max: number; step: number; prefix?: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm"><label htmlFor={id} className="text-zinc-300">{label}</label><b className="text-gold">{prefix}{fmt(v)}</b></div>
      <input id={id} type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} className="w-full mt-2" />
    </div>
  )
}

export function Roi() {
  const [lost, setLost] = useState(10)
  const [ticket, setTicket] = useState(450)
  const [pax, setPax] = useState(3)
  const total = lost * ticket * pax * 4
  return (
    <div className="mt-28">
      <SectionHead gold eyebrow="Estimador" title="¿Cuánto vale una reserva que no se pierde?" sub="Una estimación ilustrativa con tus propios números. El impacto real se mide durante el piloto contra tu situación actual." />
      <div className="glass p-6 sm:p-10 grid md:grid-cols-2 gap-10 items-center !border-gold/15">
        <div className="space-y-7">
          <Slider id="roi-lost" label="Reservas no atendidas por semana" v={lost} set={setLost} min={1} max={60} step={1} />
          <Slider id="roi-ticket" label="Consumo promedio por persona (MXN)" v={ticket} set={setTicket} min={150} max={2500} step={50} prefix="$" />
          <Slider id="roi-pax" label="Personas por mesa" v={pax} set={setPax} min={1} max={8} step={0.5} />
        </div>
        <div className="text-center rounded-2xl bg-gradient-to-br from-gold/10 to-emerald-live/5 border border-gold/30 p-8">
          <div className="text-sm text-zinc-400">Venta mensual potencial en juego</div>
          <div id="roi-total" className="mt-2 text-4xl sm:text-5xl font-extrabold text-white">${fmt(total)}<span className="text-lg text-zinc-400"> MXN</span></div>
          <div className="text-xs text-zinc-500 mt-2">Cálculo: reservas × consumo × personas × 4 semanas</div>
          <a href="#contacto" className="btn-gold mt-6 w-full">Medirlo en mi restaurante</a>
        </div>
      </div>
    </div>
  )
}
