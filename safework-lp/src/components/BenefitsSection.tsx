import { ArrowUpRight } from '@phosphor-icons/react'
import { siteContent } from '../content/siteContent'

export function BenefitsSection() {
  return (
    <section className="section section-light benefits" id="beneficios" aria-labelledby="benefits-title">
      <div className="section-number">05</div>
      <div className="section-lead">
        <p className="eyebrow">Valor para SST</p>
        <h2 id="benefits-title">O olhar técnico ganha continuidade e memória.</h2>
      </div>
      <div className="benefit-columns">
        {siteContent.benefits.map((benefit, index) => (
          <article key={benefit}>
            <span>0{index + 1}</span>
            <ArrowUpRight aria-hidden size={26} />
            <p>{benefit}</p>
          </article>
        ))}
      </div>
      <div className="business-value">
        <p className="eyebrow">Valor para o negócio</p>
        <p>
          Prevenir com mais contexto ajuda a concentrar tempo e investimento onde a investigação técnica encontra maior relevância.
        </p>
      </div>
    </section>
  )
}
