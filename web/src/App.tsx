import { AnimatePresence, motion } from 'framer-motion'
import { LangProvider } from './i18n'
import { ViewProvider, useView } from './view'
import Header from './components/Header'
import Hero from './components/Hero'
import { Services } from './components/Sections'
import { SiraIntro, SiraProblem, SiraAgent, SiraPanel } from './components/Sira'
import { Simulator, Roi } from './components/Lab'
import { Upcoming, Method, Security, About } from './components/Company'
import { Contact, Footer } from './components/Conversion'

function MainContent() {
  const { view } = useView()

  return (
    <>
      <Header />
      <main className="min-h-[70vh]">
        <AnimatePresence mode="wait">
          {view === 'nootus' ? (
            <motion.div
              key="nootus-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <Hero />
              <Services />
              <Upcoming />
              <Method />
              <Security />
              <About />
              <Contact />
            </motion.div>
          ) : (
            <motion.div
              key="sira-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="relative bg-black"
            >
              {/* SIRA — producto dedicado de NOOTUS IA para restauración */}
              <section
                id="sira"
                aria-label="SIRA, solución de NOOTUS IA para restauración"
                className="relative pt-14 sm:pt-20 pb-20 border-b border-gold/15 overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-[620px] pointer-events-none bg-[radial-gradient(760px_420px_at_50%_0%,rgba(229,195,132,0.16),transparent_70%)]" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
                  <SiraIntro />
                  <SiraProblem />
                  <SiraAgent />
                  <SiraPanel />
                  <Simulator />
                  <Roi />
                </div>
              </section>
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <ViewProvider>
        <MainContent />
      </ViewProvider>
    </LangProvider>
  )
}
