import { motion } from 'framer-motion'
import { Workflow, MessageCircle, PhoneCall, Plug, Lightbulb, BarChart3, Puzzle, ArrowUpRight, CheckCircle2 } from 'lucide-react'

export const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.55 } }

export function SectionHead({ eyebrow, title, sub, gold = false, align = 'center' }: { eyebrow: string; title: string; sub?: string; gold?: boolean; align?: 'center' | 'left' }) {
  return (
    <motion.div {...fade} className={`max-w-3xl mb-12 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <div className={gold ? 'eyebrow-gold' : 'eyebrow'}>{eyebrow}</div>
      <h2 className="h2 mt-3">{title}</h2>
      {sub && <p className="mt-4 text-silver-soft">{sub}</p>}
    </motion.div>
  )
}

const services = [
  { I: Workflow, t: 'Automatización de procesos', p: 'Tareas repetitivas, traspaso de datos y notificaciones entre sistemas.', e: 'Flujos documentados, reglas, manejo de errores y monitoreo.', span: 'lg:col-span-2' },
  { I: MessageCircle, t: 'Agentes de WhatsApp', p: 'Consultas frecuentes, captación de solicitudes y seguimiento.', e: 'Agente con fuentes aprobadas, límites y derivación a una persona.', span: '' },
  { I: PhoneCall, t: 'Agentes de voz', p: 'Atención telefónica y captura estructurada de solicitudes.', e: 'Flujo de conversación, pruebas de comprensión y transferencia.', span: '' },
  { I: Plug, t: 'Integración de APIs', p: 'Sistemas que necesitan intercambiar información entre sí.', e: 'Conectores autorizados, validaciones y registro de errores.', span: '' },
  { I: Lightbulb, t: 'Consultoría en IA', p: 'Priorizar oportunidades y evaluar su viabilidad real.', e: 'Diagnóstico, alcance, riesgos y plan de implementación.', span: '' },
  { I: BarChart3, t: 'Análisis de datos', p: 'Información dispersa o indicadores poco confiables.', e: 'Datos preparados, indicadores definidos y vistas útiles.', span: '' },
  { I: Puzzle, t: 'Soluciones a medida', p: 'Procesos que una configuración estándar no resuelve.', e: 'Solución delimitada, documentación y plan de mantenimiento.', span: 'lg:col-span-2' },
]

export function Services() {
  const includes = ['Objetivo de negocio claro', 'Procesos y usuarios incluidos', 'Sistemas conectados', 'Pruebas de aceptación', 'Capacitación', 'Responsable de operación', 'Condiciones de soporte']
  return (
    <section id="servicios" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <SectionHead eyebrow="Servicios" title="Diagnóstico, construcción e integración" sub="Un portafolio pensado para resolver problemas concretos de tu operación, con entregables claros y una persona responsable de cada lado." />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map(({ I, t, p, e, span }, i) => (
          <motion.article key={t} {...fade} transition={{ delay: i * 0.06, duration: 0.5 }} className={`glass card-hover p-6 group relative overflow-hidden ${span}`}>
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/[0.03] blur-2xl group-hover:bg-white/[0.07] transition" />
            <div className="flex items-start justify-between">
              <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/15 grid place-items-center text-white"><I size={21} /></div>
              <ArrowUpRight size={18} className="text-silver-dim group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold text-white">{t}</h3>
            <p className="mt-2 text-sm">{p}</p>
            <div className="mt-4 pt-4 border-t border-white/10 text-xs text-silver-dim"><span className="uppercase tracking-[0.16em] text-[10px] text-silver-soft block mb-1">Entregable</span>{e}</div>
          </motion.article>
        ))}
      </div>
      <motion.div {...fade} className="mt-8 glass p-6 sm:p-8 grid lg:grid-cols-[260px_1fr] gap-6 items-center">
        <div>
          <div className="eyebrow">Cada contratación incluye</div>
          <p className="mt-2 text-sm">Los costos de uso y licencias de terceros se identifican por separado.</p>
        </div>
        <ul className="flex flex-wrap gap-2.5">
          {includes.map((x) => <li key={x} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-silver"><CheckCircle2 size={14} className="text-white" />{x}</li>)}
        </ul>
      </motion.div>
    </section>
  )
}
