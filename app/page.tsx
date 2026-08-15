import { Navbar } from '@/components/landing/navbar'
import { Hero } from '@/components/landing/hero'
import { FeaturesSection } from '@/components/landing/features-section'
import { HowItWorks, CtaSection, Footer } from '@/components/landing/cta'

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturesSection />
      <HowItWorks />
      <CtaSection />
      <Footer />
    </main>
  )
}
