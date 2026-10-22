import { LangProvider } from './i18n'
import Header from './components/Header'
import Hero from './components/Hero'
import { Services } from './components/Sections'
import { SiraIntro, SiraProblem, SiraAgent, SiraPanel } from './components/Sira'
import { Simulator, Roi } from './components/Lab'
import { Upcoming, Method, Security, About } from './components/Company'
import { Contact, Footer } from './components/Conversion'

export default function App() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <Services />

        {/* SIRA — producto de NOOTUS IA para restauración */}
        <section id="sira" aria-label="SIRA, solución de NOOTUS IA para restauración" className="relative py-24 bg-black border-y border-gold/15 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[600px] pointer-events-none bg-[radial-gradient(700px_400px_at_50%_0%,rgba(229,195,132,0.14),transparent_70%)]" />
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

        <Upcoming />
        <Method />
        <Security />
        <About />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  )
}
