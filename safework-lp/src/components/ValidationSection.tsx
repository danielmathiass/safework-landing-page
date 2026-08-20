import { Circle } from '@phosphor-icons/react'
import { siteContent } from '../content/siteContent'

export function ValidationSection() {
  return (
    <>
      <section className="section section-dark sectors" aria-labelledby="sectors-title">
        <div className="section-number">06</div>
        <div className="section-lead">
          <p className="eyebrow light">Onde faz sentido validar</p>
          <h2 id="sectors-title">Operações onde a rotina produz muitos sinais visuais.</h2>
        </div>
        <ul className="sector-list">
          {siteContent.sectors.map((sector) => (
            <li key={sector}>{sector}</li>
          ))}
        </ul>
      </section>

      <section className="validation" aria-labelledby="validation-title">
        <div className="validation-status">
          <Circle aria-hidden size={12} weight="fill" />
          Validação em campo
        </div>
        <div>
          <p className="eyebrow">Momento atual</p>
          <h2 id="validation-title">Estamos construindo com operações parceiras.</h2>
        </div>
        <p>
          A SafeWork está validando hipóteses, fluxos e critérios de análise. O piloto serve para aprender com cenários reais e definir onde a solução gera valor com responsabilidade.
        </p>
      </section>

      <section className="vision" aria-labelledby="vision-title">
        <p className="eyebrow light">Visão de futuro</p>
        <h2 id="vision-title">Uma prevenção que aprende com o que o campo mostra.</h2>
        <p>
          No futuro, a SafeWork poderá ampliar integrações e análises. Hoje, o foco é validar uma base útil, transparente e orientada por pessoas.
        </p>
      </section>
    </>
  )
}
