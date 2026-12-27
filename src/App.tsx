import { AnnouncementBanner } from './components/AnnouncementBanner'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { InstallSection } from './components/InstallSection'
import { LogoRibbonDivider } from './components/LogoRibbonDivider'
import { Navbar } from './components/Navbar'
import { Roadmap } from './components/Roadmap'
import { SafetySection } from './components/SafetySection'
import { Showcase } from './components/Showcase'
import { ValueStrip } from './components/ValueStrip'

function Divider() {
  return (
    <div
      className="doer-container flex items-center justify-center gap-4"
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-line" />
      <span className="h-2.5 w-2.5 shrink-0 rotate-45 border border-line-strong bg-canvas" />
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}

export function App() {
  return (
    <>
      <AnnouncementBanner />
      <Navbar />
      <main>
        <Hero />
        <LogoRibbonDivider />
        <ValueStrip />
        <Divider />
        <Showcase />
        <Divider />
        <HowItWorks />
        <Divider />
        <SafetySection />
        <Divider />
        <InstallSection />
        <Divider />
        <Roadmap />
      </main>
      <Footer />
    </>
  )
}

export default App
