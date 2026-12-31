import { motion } from 'framer-motion'
import { MessageCircle, PhoneCall, Plug, Workflow, BarChart3, Lightbulb, MapPin, Search, Users, LineChart, ShieldCheck } from 'lucide-react'
import { useLang } from '../i18n'
import { useView } from '../view'

function Orbit() {
  const { t } = useLang()
  const orbit = [
    { I: Workflow, t: t('Automatización', 'Automation') },
    { I: MessageCircle, t: 'WhatsApp' },
    { I: PhoneCall, t: t('Voz', 'Voice') },
    { I: Plug, t: 'APIs' },
    { I: BarChart3, t: t('Datos', 'Data') },
    { I: Lightbulb, t: t('Consultoría', 'Consulting') },
  ]
  const R = 46 // % radius
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-[12%] rounded-full border border-dashed border-white/10 animate-spinSlow" />
      <div className="absolute inset-[26%] rounded-full border border-white/5" />
      <div className="absolute inset-[30%] rounded-full bg-white/[0.04] blur-2xl" />
      {/* centro */}
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }}
        className="absolute inset-[34%] rounded-full bg-gradient-to-b from-zinc-800 to-black border border-white/15 grid place-items-center shadow-[0_0_80px_-10px_rgba(255,255,255,0.25)]">
        <img src="/brand/nootus-mark.png" alt="" className="w-[58%] animate-floaty" />
      </motion.div>
      {/* nodos orbitando */}
      <div className="absolute inset-0 animate-spinSlow">
        {orbit.map(({ I, t }, i) => {
          const a = (i / orbit.length) * Math.PI * 2 - Math.PI / 2
          return (
            <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%` }}>
              <div className="animate-spinRev">
                <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex flex-col items-center gap-1.5">
                  <span className="h-12 w-12 rounded-2xl bg-zinc-950/90 border border-white/15 grid place-items-center text-white shadow-lg backdrop-blur"><I size={20} /></span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-silver-soft">{t}</span>
                </motion.div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Hero() {
  const { t } = useLang()
  const { switchView } = useView()
  const pillars = [
    [Search, t('Diagnóstico primero', 'Discovery first'), t('Entendemos el proceso antes de elegir la herramienta.', 'Understanding the process before choosing the tool.')],
    [Users, t('Personas en el ciclo', 'Human-in-the-loop'), t('Derivación humana cuando el caso lo requiere.', 'Human handoff whenever the context demands it.')],
    [LineChart, t('Resultados medibles', 'Measurable ROI'), t('Partimos de una línea base y medimos la mejora.', 'We start from a baseline and track real improvements.')],
    [ShieldCheck, t('Datos protegidos', 'Protected data'), t('Permisos mínimos y trazabilidad de decisiones.', 'Least privilege access and auditable decisions.')],
  ] as const
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-14 sm:pt-20 pb-20 grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
        <div>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase text-silver">
            <MapPin size={13} /> {t('Guadalajara, Jalisco · México', 'Guadalajara, Jalisco · Mexico')}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} id="hero-title"
            className="mt-6 font-display text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.05] text-chrome">
            {t('Inteligencia artificial que resuelve problemas reales de tu empresa', 'Artificial intelligence that solves real business problems')}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-6 text-base sm:text-lg max-w-xl">
            {t(
              <>En <b className="text-white font-semibold">NOOTUS IA</b> conectamos tus procesos, información y herramientas para reducir trabajo repetitivo, mejorar la atención a tus clientes y facilitar decisiones. Soluciones útiles, comprensibles y mantenibles.</>,
              <>At <b className="text-white font-semibold">NOOTUS IA</b> we connect your workflows, data, and tools to reduce repetitive tasks, enhance customer care, and empower decision-making. Practical, clear, and maintainable solutions.</>
            )}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-9 flex flex-col sm:flex-row gap-3">
            <a id="hero-contact" href="#contacto" className="btn-primary">{t('Agendar diagnóstico', 'Book a discovery call')}</a>
            <a id="hero-services" href="#servicios" className="btn-ghost">{t('Ver servicios', 'Explore services')}</a>
          </motion.div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            href="#sira"
            onClick={(e) => {
              e.preventDefault()
              switchView('sira')
            }}
            className="mt-10 inline-flex items-center gap-4 rounded-2xl border border-gold/25 bg-gradient-to-r from-gold/10 to-transparent pl-2 pr-5 py-2 hover:border-gold/50 transition group"
          >
            <span className="h-12 w-12 rounded-xl bg-black grid place-items-center border border-gold/30"><img src="/brand/sira-mark.png" alt="" className="h-7" /></span>
            <span className="text-left">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gold">{t('Nuestro primer producto', 'Our flagship product')}</span>
              <span className="block text-sm text-white font-medium group-hover:text-gold transition">{t('SIRA — Reservas y administración para restaurantes →', 'SIRA — Bookings & floor management for restaurants →')}</span>
            </span>
          </motion.a>
        </div>
        <Orbit />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-white/10 bg-white/10">
          {pillars.map(([I, t, d]) => (
            <div key={t} className="bg-carbon/95 p-5 sm:p-6">
              <I size={20} className="text-white" />
              <div className="mt-3 font-semibold text-white text-sm sm:text-base">{t}</div>
              <div className="mt-1 text-xs sm:text-sm text-silver-dim">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
