import { CtaFooter } from "./components/CtaFooter"
import { DifferentiationSection } from "./components/DifferentiationSection"
import { FeatureSection } from "./components/FeatureSection"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { HowItWorks } from "./components/HowItWorks"
import { NewsletterSection } from "./components/NewsletterSection"
import { SusuSection } from "./components/SusuSection"
import { TechSection } from "./components/TechSection"
import { TrustSection } from "./components/TrustSection"
import { ValuePropSection } from "./components/ValuePropSection"

function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <ValuePropSection />
        <FeatureSection />
        <SusuSection />
        <DifferentiationSection />
        <HowItWorks />
        <TrustSection />
        <TechSection />
        <NewsletterSection />
        <CtaFooter />
      </main>
    </>
  )
}

export default App
