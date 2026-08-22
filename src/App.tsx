import { AboutSection } from './components/AboutSection'
import { BenefitsSection } from './components/BenefitsSection'
import { FinalCta, Footer } from './components/FinalCta'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ImpactSection } from './components/ImpactSection'
import { ProblemSection } from './components/ProblemSection'
import { ProcessSection } from './components/ProcessSection'
import { SolutionSection } from './components/SolutionSection'

export function App() {
  return (
    <div className="site-shell" data-theme="safework-deep-tech">
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <ImpactSection />
        <SolutionSection />
        <ProcessSection />
        <BenefitsSection />
        <AboutSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
