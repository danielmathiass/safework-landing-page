import { ArrowUpRight, WhatsappLogo } from '@phosphor-icons/react'
import { WhatsAppLink } from './WhatsAppLink'

export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <p className="eyebrow">Próximo passo</p>
      <h2 id="final-cta-title">Sua operação pode ajudar a construir essa visão.</h2>
      <WhatsAppLink className="button button-dark" location="final-cta">
        <WhatsappLogo aria-hidden size={26} weight="bold" />
        Iniciar conversa
        <ArrowUpRight aria-hidden size={22} />
      </WhatsAppLink>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <a className="brand" href="#inicio" aria-label="SafeWork — voltar ao início">SAFEWORK</a>
      <p>Inteligência visual para apoiar a prevenção.</p>
      <span>© {new Date().getFullYear()} SafeWork</span>
    </footer>
  )
}
