import { motion } from 'framer-motion'
import { Briefcase, CalendarClock, BookOpen, FileText, PieChart, Boxes, Search, PenTool, Hammer, FlaskConical, Rocket, RefreshCw,
  KeyRound, Database, Bot, Siren, Archive, Target, Eye, Compass, HeartHandshake, Scale, Users, Shield, TrendingUp, MapPin } from 'lucide-react'
import { SectionHead, fade } from './Sections'

export function Upcoming() {
  const items = [
    [Briefcase, 'Asistente comercial y de seguimiento', 'Captar consultas, calificar oportunidades y apoyar el seguimiento de ventas.'],
    [CalendarClock, 'Asistente de agenda y atención', 'Recibir solicitudes de cita, consultar disponibilidad y enviar recordatorios.'],
    [BookOpen, 'Asistente interno de conocimiento', 'Respuestas con fuentes sobre manuales y procedimientos, con acceso por rol.'],
    [FileText, 'Centro de documentos y procesos', 'Extraer datos, clasificar documentos y preparar registros para revisión.'],
    [PieChart, 'Panel de inteligencia de negocio', 'Integrar indicadores, alertas y reportes útiles para decidir.'],
    [Boxes, 'Módulos de automatización sectorial', 'Reutilizar conexiones y flujos ya probados en procesos recurrentes.'],
  ] as const
  return (
    <section id="proximas" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <SectionHead eyebrow="Ecosistema de productos" title="SIRA es solo el comienzo" sub="Estas son líneas que estamos explorando. Las convertimos en producto solo cuando varias empresas comparten el mismo problema y la solución demuestra su valor." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <motion.a {...fade} href="#sira" className="glass p-6 !border-gold/40 bg-gradient-to-br from-gold/10 to-transparent relative overflow-hidden group lg:row-span-2 flex flex-col">
          <span className="self-start rounded-full bg-gold text-obsidian text-[10px] font-bold tracking-wider px-2.5 py-1">DISPONIBLE PARA PILOTOS</span>
          <img src="/brand/sira-logo.png" alt="SIRA by NOOTUS IA" className="w-40 mx-auto my-8 group-hover:scale-105 transition duration-500" />
          <h3 className="font-display text-xl font-semibold text-white">SIRA · Restauración</h3>
          <p className="mt-2 text-sm">Sistema Integral de Reservas y Administración para restaurantes y negocios afines.</p>
          <span className="mt-auto pt-5 text-sm text-gold font-semibold">Conocer SIRA →</span>
        </motion.a>
        {items.map(([I, t, d], i) => (
          <motion.article key={t} {...fade} transition={{ delay: i * 0.06, duration: 0.5 }} className="glass card-hover p-6">
            <div className="flex items-center justify-between">
              <I size={22} className="text-white" />
              <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] tracking-wider uppercase text-silver-dim">En exploración</span>
            </div>
            <h3 className="mt-4 font-semibold text-white">{t}</h3>
            <p className="mt-2 text-sm">{d}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export function Method() {
  const stages = [
    [Search, 'Descubrir', 'Entendemos proceso, usuarios, datos y problema. Medimos la situación inicial.'],
    [PenTool, 'Priorizar y diseñar', 'Comparamos opciones, delimitamos alcance y riesgos, acordamos arquitectura y costos.'],
    [Hammer, 'Construir', 'Configuramos flujos, agentes e integraciones en un entorno de prueba.'],
    [FlaskConical, 'Pilotar', 'Probamos con usuarios y volumen controlados. Registramos errores y derivaciones.'],
    [Rocket, 'Desplegar', 'Activamos gradualmente, capacitamos y documentamos la recuperación.'],
    [RefreshCw, 'Operar y mejorar', 'Revisamos desempeño, costos e incidentes. Priorizamos mejoras contigo.'],
  ] as const
  return (
    <section id="metodologia" className="relative py-24 border-y border-white/5 bg-carbon/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead eyebrow="Metodología" title="Entregas cortas, decisiones con evidencia" sub="Cada etapa termina con una revisión conjunta para continuar, ajustar o detener. Un responsable de tu empresa y uno de NOOTUS IA." />
        <ol className="relative grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stages.map(([I, t, d], i) => (
            <motion.li key={t} {...fade} transition={{ delay: i * 0.07, duration: 0.5 }} className="glass p-6 relative overflow-hidden group">
              <span className="absolute right-4 top-2 font-display text-7xl font-bold text-white/[0.04] group-hover:text-white/[0.08] transition">0{i + 1}</span>
              <div className="h-10 w-10 rounded-full border border-white/20 grid place-items-center text-white"><I size={18} /></div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{t}</h3>
              <p className="mt-2 text-sm">{d}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Security() {
  const items = [
    [Database, 'Datos con propósito', 'Definimos qué información entra, para qué se usa, quién la ve y cuándo se elimina.'],
    [KeyRound, 'Accesos mínimos', 'Cuentas individuales, permisos mínimos, secretos protegidos y separación entre clientes.'],
    [Bot, 'Agentes con límites', 'Acciones restringidas, confirmación en operaciones sensibles y derivación humana.'],
    [Shield, 'Proveedores revisados', 'Evaluamos cómo cada proveedor trata y conserva la información antes de usarlo.'],
    [Siren, 'Continuidad', 'Monitoreo, alertas, procedimiento de contención y modo de operación manual.'],
    [Archive, 'Salida ordenada', 'Plazos de retención, exportación y revocación de accesos al terminar.'],
  ] as const
  return (
    <section id="seguridad" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">
        <div className="lg:sticky lg:top-32">
          <SectionHead align="left" eyebrow="Seguridad y datos" title="La confianza se diseña desde el inicio" sub="La automatización no garantiza ausencia de errores. Por eso cada proyecto define límites claros, trazabilidad y una persona responsable de las excepciones." />
          <motion.div {...fade} className="-mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm">
            <b className="text-white">Nuestro compromiso:</b> explicar capacidades, límites y costos sin prometer autonomía total.
          </motion.div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map(([I, t, d], i) => (
            <motion.div key={t} {...fade} transition={{ delay: i * 0.05, duration: 0.5 }} className="glass card-hover p-5">
              <I size={20} className="text-white" />
              <h3 className="mt-3 font-semibold text-white">{t}</h3>
              <p className="mt-1.5 text-sm">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function About() {
  const values = [
    [Compass, 'Resolución de problemas', 'Entender el proceso antes de elegir la herramienta.'],
    [Scale, 'Honestidad', 'Capacidades, límites y costos claros.'],
    [Users, 'Colaboración', 'Negocio, tecnología y experiencia de usuario juntos.'],
    [HeartHandshake, 'Responsabilidad', 'Proteger la información y la trazabilidad.'],
    [TrendingUp, 'Mejora continua', 'Aprender de los resultados y corregir.'],
  ] as const
  return (
    <section id="nosotros" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fade}>
            <div className="eyebrow">Nosotros</div>
            <h2 className="h2 mt-3">Tecnología aplicada, hecha en Jalisco</h2>
            <p className="mt-5">NOOTUS IA es una empresa mexicana de soluciones de inteligencia artificial para empresas, que nace en la Zona Metropolitana de Guadalajara. Somos un equipo multidisciplinario con una mentalidad clara: resolver problemas concretos del negocio.</p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm text-white"><MapPin size={16} /> Zona Metropolitana de Guadalajara, Jalisco</div>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-5">
            <motion.div {...fade} className="glass p-6">
              <Target className="text-white" size={22} />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">Misión</h3>
              <p className="mt-2 text-sm">Ayudar a las empresas a resolver problemas operativos mediante IA, automatización e integración de información, con soluciones útiles, comprensibles y mantenibles que respeten a las personas y los datos.</p>
            </motion.div>
            <motion.div {...fade} transition={{ delay: 0.1, duration: 0.55 }} className="glass p-6">
              <Eye className="text-white" size={22} />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">Visión</h3>
              <p className="mt-2 text-sm">Construir desde Jalisco una empresa mexicana de tecnología aplicada, reconocida por resultados verificables, relaciones de largo plazo y soluciones que crecen de manera responsable.</p>
            </motion.div>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 md:grid-cols-5 gap-px rounded-2xl overflow-hidden border border-white/10 bg-white/10">
          {values.map(([I, t, d]) => (
            <div key={t} className="bg-obsidian/95 p-5 hover:bg-carbon transition">
              <I size={18} className="text-white" />
              <div className="mt-3 text-sm font-semibold text-white">{t}</div>
              <div className="mt-1 text-xs text-silver-dim">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
