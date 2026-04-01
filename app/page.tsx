import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { TakeawaysSection } from "@/components/takeaways-section"
import { ScriptureSection } from "@/components/scripture-section"
import { CTASection } from "@/components/cta-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <TakeawaysSection />
      <ScriptureSection />
      <CTASection />
    </main>
  )
}
