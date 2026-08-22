import { ArrowRight } from '@phosphor-icons/react'
import { siteContent } from '../content/siteContent'
import { WhatsAppLink } from './WhatsAppLink'

export function BenefitsSection() {
  return (
    <section className="section section-light benefits" id="beneficios" aria-labelledby="benefits-title">
      <div className="section-lead">
        <p className="eyebrow">Mais alcance para quem já cuida da segurança.</p>
        <h2 id="benefits-title">A SafeWork não substitui sua equipe de SST — ela amplia o alcance dela<span className='dot-detail'>.</span></h2>
        <p className="section-intro">O julgamento humano e a presença em campo continuam com as pessoas; a análise contínua de grandes volumes de imagem fica com a máquina.</p>
      </div>
      <div className="business-uses" aria-label="Aplicações para a equipe de SST">
        {siteContent.businessUses.map((use, index) => <span key={use}><small>0{index + 1}</small>{use}</span>)}
        <WhatsAppLink className="business-use-cta" location="benefits">
          Saiba mais <ArrowRight aria-hidden size={20} />
        </WhatsAppLink>
      </div>
    </section>
  )
}
