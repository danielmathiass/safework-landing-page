import { siteContent } from '../content/siteContent'

export function AboutSection() {
  return (
    <section className="vision" id="sobre" aria-labelledby="vision-title">
      <p className="eyebrow light">Hoje, análise de SST. Amanhã, uma camada permanente de inteligência.</p>
      <h2 id="vision-title">Uma câmera<span className='dot-detail'>.</span> Múltiplas camadas de inteligência<span className='dot-detail'>.</span></h2>
      <p>A mesma infraestrutura que hoje gera ocorrências e indicadores pode amanhã habilitar:</p>
      <div className="vision-capabilities">
        {siteContent.futureCapabilities.map((item) => <span key={item}>{item}</span>)}
      </div>
      <strong className='vision-last-phrase'>"Uma operação cada vez mais capaz de ver o risco antes do acidente".</strong>
    </section>
  )
}
