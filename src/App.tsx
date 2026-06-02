import { CustomCursor } from './components/CustomCursor'
import { IntroLoader } from './components/IntroLoader'
import { SiteBackground, SiteNav } from './components/SiteChrome'
import { ContactSection } from './components/sections/ContactSection'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { FocusSection } from './components/sections/FocusSection'
import { HeroSection } from './components/sections/HeroSection'
import { MetricsSection } from './components/sections/MetricsSection'
import { NarrativeSection } from './components/sections/NarrativeSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { WorkSection } from './components/sections/WorkSection'
import { MotionProvider } from './providers/MotionProvider'

function App() {
  return (
    <MotionProvider>
      <IntroLoader />
      <CustomCursor />
      <SiteBackground />
      <SiteNav />
      <main className="relative min-h-screen text-[#f5f1e8]">
        <HeroSection />
        <NarrativeSection />
        <MetricsSection />
        <WorkSection />
        <ExperienceSection />
        <SkillsSection />
        <FocusSection />
        <ContactSection />
      </main>
    </MotionProvider>
  )
}

export default App
