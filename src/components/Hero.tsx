import { ArrowRight, WhatsappLogo } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'motion/react'
import { WhatsAppLink } from './WhatsAppLink'
import KineticGrid from './ui/kinetic-grid'

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <KineticGrid className="hero-grid" globalColor="monochrome">
        <motion.div
          className="hero-content"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="hero-kicker">Visão computacional para SST</p>
          <h1 id="hero-title">De câmera a prevenção<span className='hero-title-detail'>.</span></h1>
          <p className="hero-tagline">A SafeWork transforma vídeo do chão de fábrica em ocorrências, indicadores e ações para sua equipe de SST.</p>
          <div className="hero-actions">
            <WhatsAppLink className="button button-primary" location="hero">
              <WhatsappLogo aria-hidden size={24} weight="bold" />
              Quero conhecer a SafeWork
            </WhatsAppLink>
            <WhatsAppLink className="text-link" location="hero-pilot">
              Solicitar um piloto <ArrowRight aria-hidden size={20} />
            </WhatsAppLink>
          </div>
        </motion.div>
      </KineticGrid>
    </section>
  )
}
