import { ThemeProvider } from "@/components/theme-provider"
import { Atmosphere } from "@/components/atmosphere"
import { SiteHeader } from "@/components/site-header"
import { MoodDock } from "@/components/mood-dock"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Stack } from "@/components/stack"
import { Rift } from "@/components/rift"
import { Activity } from "@/components/activity"
import { Solving } from "@/components/solving"
import { Moments } from "@/components/moments"
import { Education } from "@/components/education"
import { Beyond } from "@/components/beyond"
import { Process } from "@/components/process"
import { Questions } from "@/components/questions"
import { OffTheClock } from "@/components/off-the-clock"
import { Contact } from "@/components/contact"

export default function App() {
  return (
    <ThemeProvider>
      <Atmosphere />
      <div aria-hidden className="grain" />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Stack />
        <Rift />
        <Activity />
        <Solving />
        <Moments />
        <Education />
        <Beyond />
        <OffTheClock />
        <Process />
        <Questions />
        <Contact />
      </main>
      <MoodDock />
    </ThemeProvider>
  )
}
