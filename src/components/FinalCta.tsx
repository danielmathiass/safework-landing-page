import { ArrowUpRight, WhatsappLogo } from '@phosphor-icons/react'
import { WhatsAppLink } from './WhatsAppLink'

export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <p className="eyebrow">Alguns riscos duram segundos. Sua empresa precisa conseguir vê-los.</p>
      <h2 id="final-cta-title">Transforme as câmeras que você já tem em uma nova fonte de inteligência para SST<span className='dot-detail'>.</span></h2>
      <p className="final-cta-copy">Descubra desvios. Identifique padrões. Direcione ações. Previna antes de reagir.</p>
      <div className="final-cta-brand"><strong>SafeWork</strong><span>A segurança que enxerga o que sua equipe não consegue.</span></div>
      <div className="final-cta-actions">
        <WhatsAppLink className="button button-dark" location="final-cta">
          <WhatsappLogo aria-hidden size={26} weight="bold" />
          Quero conversar com a SafeWork
          <ArrowUpRight aria-hidden size={22} />
        </WhatsAppLink>
        <WhatsAppLink className="text-link text-link-dark" location="final-cta-pilot">Solicitar piloto <ArrowUpRight aria-hidden size={20} /></WhatsAppLink>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <a className="brand" href="#inicio" aria-label="SafeWork — voltar ao início">SAFEWORK</a>
      <p>Visão computacional para Segurança e Saúde no Trabalho.</p>
      <p>Do vídeo ao dado. Do dado à decisão. Da decisão à prevenção.</p>
      <span>© {new Date().getFullYear()} SafeWork</span>
    </footer>
  )
}
