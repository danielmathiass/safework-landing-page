import { CheckCircle } from '@phosphor-icons/react'

const signals = [
  ['EPI', 'Uso observado no recorte analisado'],
  ['Contexto', 'Área, momento e situação relacionados'],
  ['Recorrência', 'Sinais que aparecem mais de uma vez'],
]

export function SolutionSection() {
  return (
    <section className="section section-dark solution" id="solucao" aria-labelledby="solution-title">
      <div className="section-number">02</div>
      <div className="solution-copy">
        <p className="eyebrow light">Da imagem à evidência</p>
        <h2 id="solution-title">Mais contexto para orientar a prevenção.</h2>
        <p className="large-copy">
          A SafeWork apoia a leitura de registros visuais e organiza sinais relevantes para a equipe de SST.
        </p>
      </div>
      <div className="analysis-panel" aria-label="Exemplo de sinais estruturados">
        <div className="panel-header">
          <span>Análise / recorte 024</span>
          <strong>Em revisão humana</strong>
        </div>
        {signals.map(([title, description]) => (
          <div className="analysis-row" key={title}>
            <CheckCircle aria-hidden size={20} weight="fill" />
            <span>{title}</span>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
