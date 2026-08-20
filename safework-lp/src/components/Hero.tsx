import { ArrowRight, WhatsappLogo } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'motion/react'
import { WhatsAppLink } from './WhatsAppLink'

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <img
        className="hero-image"
        src="/assets/safework-industrial-hero.png"
        alt="Profissionais de segurança caminhando em uma instalação industrial ao amanhecer"
      />
      <div className="hero-scrim" aria-hidden="true" />

      <motion.div
        className="hero-content"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <p className="eyebrow light">Visão aplicada à prevenção</p>
        <h1 id="hero-title">Visão aplicada à prevenção</h1>
        <div className="signal-rule" aria-hidden="true" />
        <p className="hero-tagline">Segurança que enxerga antes do risco.</p>
        <p className="hero-copy">
          Imagens industriais se tornam sinais claros para apoiar decisões de SST.
        </p>
        <div className="hero-actions">
          <WhatsAppLink className="button button-primary" location="hero">
            <WhatsappLogo aria-hidden size={24} weight="bold" />
            Falar com a SafeWork
          </WhatsAppLink>
          <a className="text-link" href="#como-funciona">
            Ver o processo <ArrowRight aria-hidden size={20} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
