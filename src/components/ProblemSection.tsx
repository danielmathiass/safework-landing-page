import { siteContent } from '../content/siteContent'

export function ProblemSection() {
  return (
    <section className="section section-light problem" id="problema" aria-labelledby="problem-title">
      <div className="section-lead">
        <p className="eyebrow">O risco não espera sua equipe olhar para a tela certa.</p>
        <h2 id="problem-title">Ninguém consegue estar em todos os lugares ao mesmo tempo<span className='dot-detail'>.</span></h2>
        <p className="section-intro">Enquanto SST cuida de treinamentos, auditorias e campo, desvios acontecem — muitas vezes diante de uma câmera que ninguém está assistindo.</p>
      </div>
      <div className="editorial-list">
        {siteContent.problems.map((problem) => (
          <article className="editorial-row" key={problem.index}>
            <span>{problem.index}</span>
            <h3>{problem.title}</h3>
            <p>{problem.description}</p>
          </article>
        ))}
      </div>
      <div className="section-statement">
        <span>O problema nunca foi falta de câmera.</span>
        <strong>É transformar o que ela enxerga em ação.</strong>
      </div>
    </section>
  )
}
