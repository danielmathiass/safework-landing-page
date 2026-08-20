import { AboutSection } from './components/AboutSection'
import { BenefitsSection } from './components/BenefitsSection'
import { FinalCta, Footer } from './components/FinalCta'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { OutputsSection } from './components/OutputsSection'
import { ProblemSection } from './components/ProblemSection'
import { ProcessSection } from './components/ProcessSection'
import { SolutionSection } from './components/SolutionSection'
import { ValidationSection } from './components/ValidationSection'

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <ProcessSection />
        <OutputsSection />
        <BenefitsSection />
        <ValidationSection />
        <AboutSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
