import { motion } from 'framer-motion'
import { Workflow, MessageCircle, PhoneCall, Plug, Lightbulb, BarChart3, Puzzle, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { useLang } from '../i18n'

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

export function Services() {
  const { t } = useLang()
  const services = [
    {
      I: Workflow,
      t: t('Automatización de procesos', 'Process automation'),
      p: t('Tareas repetitivas, traspaso de datos y notificaciones entre sistemas.', 'Repetitive tasks, data bridging, and cross-system notifications.'),
      e: t('Flujos documentados, reglas, manejo de errores y monitoreo.', 'Documented workflows, business logic, error handling, and monitoring.'),
      span: 'lg:col-span-2',
    },
    {
      I: MessageCircle,
      t: t('Agentes de WhatsApp', 'WhatsApp AI agents'),
      p: t('Consultas frecuentes, captación de solicitudes y seguimiento.', 'FAQs, inbound inquiry intake, and automated follow-ups.'),
      e: t('Agente con fuentes aprobadas, límites y derivación a una persona.', 'Agent trained on verified sources, safety limits, and human handoff.'),
      span: '',
    },
    {
      I: PhoneCall,
      t: t('Agentes de voz', 'Voice AI agents'),
      p: t('Atención telefónica y captura estructurada de solicitudes.', 'Phone call answering and structured intake with ultra-low latency.'),
      e: t('Flujo de conversación, pruebas de comprensión y transferencia.', 'Conversational dialogue tree, intent testing, and seamless call transfer.'),
      span: '',
    },
    {
      I: Plug,
      t: t('Integración de APIs', 'API integrations'),
      p: t('Sistemas que necesitan intercambiar información entre sí.', 'Legacy software and modern tools synchronizing reliable data.'),
      e: t('Conectores autorizados, validaciones y registro de errores.', 'Authenticated connectors, payload validation, and telemetry logs.'),
      span: '',
    },
    {
      I: Lightbulb,
      t: t('Consultoría en IA', 'AI consulting & strategy'),
      p: t('Priorizar oportunidades y evaluar su viabilidad real.', 'Identifying high-impact opportunities and checking real business feasibility.'),
      e: t('Diagnóstico, alcance, riesgos y plan de implementación.', 'Discovery diagnosis, scope blueprint, risk assessment, and rollout plan.'),
      span: '',
    },
    {
      I: BarChart3,
      t: t('Análisis de datos', 'Data analytics'),
      p: t('Información dispersa o indicadores poco confiables.', 'Dispersed business records turned into actionable visibility.'),
      e: t('Datos preparados, indicadores definidos y vistas útiles.', 'Clean data pipelines, KPI definitions, and operational executive views.'),
      span: '',
    },
    {
      I: Puzzle,
      t: t('Soluciones a medida', 'Custom AI solutions'),
      p: t('Procesos que una configuración estándar no resuelve.', 'Specific proprietary business rules that off-the-shelf software cannot fit.'),
      e: t('Solución delimitada, documentación y plan de mantenimiento.', 'Tailored architecture, end-to-end documentation, and maintenance SLA.'),
      span: 'lg:col-span-2',
    },
  ]

  const includes = [
    t('Objetivo de negocio claro', 'Clear business objective'),
    t('Procesos y usuarios incluidos', 'Defined scope & user roles'),
    t('Sistemas conectados', 'Integrated business systems'),
    t('Pruebas de aceptación', 'Acceptance test criteria'),
    t('Capacitación', 'Team training & onboarding'),
    t('Responsable de operación', 'Dedicated operational lead'),
    t('Condiciones de soporte', 'Clear SLA & support terms'),
  ]

  return (
    <section id="servicios" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <SectionHead
        eyebrow={t('Servicios', 'Services')}
        title={t('Diagnóstico, construcción e integración', 'Diagnosis, development, and integration')}
        sub={t(
          'Un portafolio pensado para resolver problemas concretos de tu operación, con entregables claros y una persona responsable de cada lado.',
          'A strategic portfolio designed to solve practical operational bottlenecks, with tangible deliverables and mutual accountability.'
        )}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map(({ I, t: title, p, e, span }, i) => (
          <motion.article key={i} {...fade} transition={{ delay: i * 0.06, duration: 0.5 }} className={`glass card-hover p-6 group relative overflow-hidden ${span}`}>
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/[0.03] blur-2xl group-hover:bg-white/[0.07] transition" />
            <div className="flex items-start justify-between">
              <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/15 grid place-items-center text-white"><I size={21} /></div>
              <ArrowUpRight size={18} className="text-silver-dim group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm">{p}</p>
            <div className="mt-4 pt-4 border-t border-white/10 text-xs text-silver-dim">
              <span className="uppercase tracking-[0.16em] text-[10px] text-silver-soft block mb-1">{t('Entregable', 'Deliverable')}</span>
              {e}
            </div>
          </motion.article>
        ))}
      </div>
      <motion.div {...fade} className="mt-8 glass p-6 sm:p-8 grid lg:grid-cols-[260px_1fr] gap-6 items-center">
        <div>
          <div className="eyebrow">{t('Cada contratación incluye', 'Every project includes')}</div>
          <p className="mt-2 text-sm">{t('Los costos de uso y licencias de terceros se identifican por separado.', 'Third-party usage and licensing costs are transparently detailed separately.')}</p>
        </div>
        <ul className="flex flex-wrap gap-2.5">
          {includes.map((x) => (
            <li key={x} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-silver">
              <CheckCircle2 size={14} className="text-white" />
              {x}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
