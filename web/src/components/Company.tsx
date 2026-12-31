import { motion } from 'framer-motion'
import { Briefcase, CalendarClock, BookOpen, FileText, PieChart, Boxes, Search, PenTool, Hammer, FlaskConical, Rocket, RefreshCw,
  KeyRound, Database, Bot, Siren, Archive, Target, Eye, Compass, HeartHandshake, Scale, Users, Shield, TrendingUp, MapPin } from 'lucide-react'
import { SectionHead, fade } from './Sections'
import { useLang } from '../i18n'
import { useView } from '../view'

export function Upcoming() {
  const { t } = useLang()
  const { switchView } = useView()
  const items = [
    [Briefcase, t('Asistente comercial y de seguimiento', 'Sales & lead qualification assistant'), t('Captar consultas, calificar oportunidades y apoyar el seguimiento de ventas.', 'Capture inquiries, score inbound leads, and streamline sales pipeline follow-ups.')],
    [CalendarClock, t('Asistente de agenda y atención', 'Appointment & scheduling assistant'), t('Recibir solicitudes de cita, consultar disponibilidad y enviar recordatorios.', 'Handle appointment requests, sync calendars, and automate confirmation sequences.')],
    [BookOpen, t('Asistente interno de conocimiento', 'Internal knowledge assistant'), t('Respuestas con fuentes sobre manuales y procedimientos, con acceso por rol.', 'Source-cited Q&A over internal SOPs, manuals, and role-based permissions.')],
    [FileText, t('Centro de documentos y procesos', 'Document intelligence & extraction'), t('Extraer datos, clasificar documentos y preparar registros para revisión.', 'Extract invoice and receipt data, classify attachments, and stage records for approval.')],
    [PieChart, t('Panel de inteligencia de negocio', 'Executive BI dashboard'), t('Integrar indicadores, alertas y reportes útiles para decidir.', 'Unify dispersed operational metrics and generate automated daily management briefs.')],
    [Boxes, t('Módulos de automatización sectorial', 'Vertical automation modules'), t('Reutilizar conexiones y flujos ya probados en procesos recurrentes.', 'Packaged connectors and reusable enterprise workflows proven in specialized industries.')],
  ] as const

  return (
    <section id="proximas" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <SectionHead
        eyebrow={t('Ecosistema de productos', 'Product ecosystem')}
        title={t('SIRA es solo el comienzo', 'SIRA is just the beginning')}
        sub={t(
          'Estas son líneas que estamos explorando. Las convertimos en producto solo cuando varias empresas comparten el mismo problema y la solución demuestra su valor.',
          'Future specialized verticals under exploration. We formalize custom builds into products only when shared industry demand and verified ROI align.'
        )}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <motion.a
          {...fade}
          href="#sira"
          onClick={(e) => {
            e.preventDefault()
            switchView('sira')
          }}
          className="glass p-6 !border-gold/40 bg-gradient-to-br from-gold/10 to-transparent relative overflow-hidden group lg:row-span-2 flex flex-col"
        >
          <span className="self-start rounded-full bg-gold text-obsidian text-[10px] font-bold tracking-wider px-2.5 py-1">
            {t('DISPONIBLE PARA PILOTOS', 'AVAILABLE FOR PILOTS')}
          </span>
          <img src="/brand/sira-logo.png" alt="SIRA by NOOTUS IA" className="w-40 mx-auto my-8 group-hover:scale-105 transition duration-500" />
          <h3 className="font-display text-xl font-semibold text-white">SIRA · {t('Restauración', 'Hospitality')}</h3>
          <p className="mt-2 text-sm">{t('Sistema Integral de Reservas y Administración para restaurantes y negocios afines.', 'Comprehensive reservation, floor management, and guest intelligence system for fine dining.')}</p>
          <span className="mt-auto pt-5 text-sm text-gold font-semibold">{t('Conocer SIRA →', 'Explore SIRA →')}</span>
        </motion.a>
        {items.map(([I, title, d], i) => (
          <motion.article key={title} {...fade} transition={{ delay: i * 0.06, duration: 0.5 }} className="glass card-hover p-6">
            <div className="flex items-center justify-between">
              <I size={22} className="text-white" />
              <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] tracking-wider uppercase text-silver-dim">
                {t('En exploración', 'In discovery')}
              </span>
            </div>
            <h3 className="mt-4 font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm">{d}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export function Method() {
  const { t } = useLang()
  const stages = [
    [Search, t('Descubrir', 'Discover'), t('Entendemos proceso, usuarios, datos y problema. Medimos la situación inicial.', 'Deep-dive into workflow, users, and telemetry. Benchmark baseline performance.')],
    [PenTool, t('Priorizar y diseñar', 'Design & Prioritize'), t('Comparamos opciones, delimitamos alcance y riesgos, acordamos arquitectura y costos.', 'Evaluate alternatives, define boundaries, mitigate risks, and fix architecture costs.')],
    [Hammer, t('Construir', 'Build'), t('Configuramos flujos, agentes e integraciones en un entorno de prueba.', 'Develop workflows, deterministic conversational agents, and staging sandbox connectors.')],
    [FlaskConical, t('Pilotar', 'Pilot'), t('Probamos con usuarios y volumen controlados. Registramos errores y derivaciones.', 'Controlled user pilot testing. Audit edge cases, handoffs, and user satisfaction.')],
    [Rocket, t('Desplegar', 'Deploy'), t('Activamos gradualmente, capacitamos y documentamos la recuperación.', 'Phased production rollout, hands-on team onboarding, and recovery failover playbooks.')],
    [RefreshCw, t('Operar y mejorar', 'Operate & Enhance'), t('Revisamos desempeño, costos e incidentes. Priorizamos mejoras contigo.', 'SLA monitoring, compute cost reviews, and agile sprint iteration based on live telemetry.')],
  ] as const

  return (
    <section id="metodologia" className="relative py-24 border-y border-white/5 bg-carbon/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          eyebrow={t('Metodología', 'Methodology')}
          title={t('Entregas cortas, decisiones con evidencia', 'Rapid sprints, evidence-driven decisions')}
          sub={t(
            'Cada etapa termina con una revisión conjunta para continuar, ajustar o detener. Un responsable de tu empresa y uno de NOOTUS IA.',
            'Every sprint gate concludes with an evidence review to proceed, pivot, or pause. Clear shared ownership between your team and NOOTUS IA.'
          )}
        />
        <ol className="relative grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stages.map(([I, title, d], i) => (
            <motion.li key={title} {...fade} transition={{ delay: i * 0.07, duration: 0.5 }} className="glass p-6 relative overflow-hidden group">
              <span className="absolute right-4 top-2 font-display text-7xl font-bold text-white/[0.04] group-hover:text-white/[0.08] transition">0{i + 1}</span>
              <div className="h-10 w-10 rounded-full border border-white/20 grid place-items-center text-white"><I size={18} /></div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm">{d}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Security() {
  const { t } = useLang()
  const items = [
    [Database, t('Datos con propósito', 'Purpose-driven data'), t('Definimos qué información entra, para qué se usa, quién la ve y cuándo se elimina.', 'Strict classification of inbound data, lifecycle, access tiers, and purge dates.')],
    [KeyRound, t('Accesos mínimos', 'Least-privilege security'), t('Cuentas individuales, permisos mínimos, secretos protegidos y separación entre clientes.', 'Individual keys, minimal scopes, vault secret management, and tenant isolation.')],
    [Bot, t('Agentes con límites', 'Bounded agents'), t('Acciones restringidas, confirmación en operaciones sensibles y derivación humana.', 'Whitelisted actions, confirmation gates on sensitive operations, and human fallback.')],
    [Shield, t('Proveedores revisados', 'Vetted vendors'), t('Evaluamos cómo cada proveedor trata y conserva la información antes de usarlo.', 'Strict review of vendor privacy terms, training disclaimers, and data residency.')],
    [Siren, t('Continuidad', 'Resilience & failover'), t('Monitoreo, alertas, procedimiento de contención y modo de operación manual.', 'Active heartbeat monitoring, anomaly alerts, and graceful fallback to manual control.')],
    [Archive, t('Salida ordenada', 'Orderly exit & purge'), t('Plazos de retención, exportación y revocación de accesos al terminar.', 'Clear contractual retention terms, export procedures, and prompt token revoking.')],
  ] as const

  return (
    <section id="seguridad" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">
        <div className="lg:sticky lg:top-32">
          <SectionHead
            align="left"
            eyebrow={t('Seguridad y datos', 'Security & Data governance')}
            title={t('La confianza se diseña desde el inicio', 'Trust is engineered from day zero')}
            sub={t(
              'La automatización no garantiza ausencia de errores. Por eso cada proyecto define límites claros, trazabilidad y una persona responsable de las excepciones.',
              'AI systems require guardrails. We implement explicit boundaries, auditable decision logs, and human-in-the-loop exception handling.'
            )}
          />
          <motion.div {...fade} className="-mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm">
            <b className="text-white">{t('Nuestro compromiso:', 'Our core principle:')}</b>{' '}
            {t(
              'explicar capacidades, límites y costos sin prometer autonomía total.',
              'communicate capabilities, real limitations, and infrastructure costs without false promises of unbounded autonomy.'
            )}
          </motion.div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map(([I, title, d], i) => (
            <motion.div key={title} {...fade} transition={{ delay: i * 0.05, duration: 0.5 }} className="glass card-hover p-5">
              <I size={20} className="text-white" />
              <h3 className="mt-3 font-semibold text-white">{title}</h3>
              <p className="mt-1.5 text-sm">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function About() {
  const { t } = useLang()
  const values = [
    [Compass, t('Resolución de problemas', 'Problem solving'), t('Entender el proceso antes de elegir la herramienta.', 'Deep operational diagnosis before choosing any software.')],
    [Scale, t('Honestidad', 'Honesty'), t('Capacidades, límites y costos claros.', 'Truthful capabilities, realistic boundaries, and clear pricing.')],
    [Users, t('Colaboración', 'Collaboration'), t('Negocio, tecnología y experiencia de usuario juntos.', 'Business context, technical engineering, and UX working together.')],
    [HeartHandshake, t('Responsabilidad', 'Responsibility'), t('Proteger la información y la trazabilidad.', 'Protecting private data and maintaining full audit trails.')],
    [TrendingUp, t('Mejora continua', 'Continuous iteration'), t('Aprender de los resultados y corregir.', 'Measuring empirical results and actively refining workflows.')],
  ] as const

  return (
    <section id="nosotros" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fade}>
            <div className="eyebrow">{t('Nosotros', 'About us')}</div>
            <h2 className="h2 mt-3">{t('Tecnología aplicada, hecha en Jalisco', 'Applied AI engineering, crafted in Jalisco')}</h2>
            <p className="mt-5">
              {t(
                'NOOTUS IA es una empresa mexicana de soluciones de inteligencia artificial para empresas, que nace en la Zona Metropolitana de Guadalajara. Somos un equipo multidisciplinario con una mentalidad clara: resolver problemas concretos del negocio.',
                'NOOTUS IA is a Mexican company creating applied artificial intelligence solutions for businesses, born in the Guadalajara Metropolitan Area. We are a multidisciplinary team dedicated to solving concrete operational challenges.'
              )}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm text-white">
              <MapPin size={16} /> {t('Zona Metropolitana de Guadalajara, Jalisco · México', 'Guadalajara Metropolitan Area, Jalisco · Mexico')}
            </div>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-5">
            <motion.div {...fade} className="glass p-6">
              <Target className="text-white" size={22} />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">{t('Misión', 'Mission')}</h3>
              <p className="mt-2 text-sm">
                {t(
                  'Ayudar a las empresas a resolver problemas operativos mediante IA, automatización e integración de información, con soluciones útiles, comprensibles y mantenibles que respeten a las personas y los datos.',
                  'Help businesses solve operational bottlenecks with artificial intelligence, workflow automation, and systems integration through useful, comprehensible, and maintainable solutions that respect data and people.'
                )}
              </p>
            </motion.div>
            <motion.div {...fade} transition={{ delay: 0.1, duration: 0.55 }} className="glass p-6">
              <Eye className="text-white" size={22} />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">{t('Visión', 'Vision')}</h3>
              <p className="mt-2 text-sm">
                {t(
                  'Construir desde Jalisco una empresa mexicana de tecnología aplicada, reconocida por resultados verificables, relaciones de largo plazo y soluciones que crecen de manera responsable.',
                  'Build from Jalisco a Mexican applied technology firm renowned for verifiable results, enduring client partnerships, and responsibly scaling enterprise solutions.'
                )}
              </p>
            </motion.div>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 md:grid-cols-5 gap-px rounded-2xl overflow-hidden border border-white/10 bg-white/10">
          {values.map(([I, title, d]) => (
            <div key={title} className="bg-obsidian/95 p-5 hover:bg-carbon transition">
              <I size={18} className="text-white" />
              <div className="mt-3 text-sm font-semibold text-white">{title}</div>
              <div className="mt-1 text-xs text-silver-dim">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
