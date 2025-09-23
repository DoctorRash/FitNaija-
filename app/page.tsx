import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeaturesSection } from "@/components/features-section"
import { ScreenshotsSection } from "@/components/screenshots-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { WhyFitNaijaSection } from "@/components/why-fitnaija-section"
import { DownloadSection } from "@/components/download-section"
import { RoadmapSection } from "@/components/roadmap-section"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <ScreenshotsSection />
      <HowItWorksSection />
      <WhyFitNaijaSection />
      <DownloadSection />
      <RoadmapSection />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
