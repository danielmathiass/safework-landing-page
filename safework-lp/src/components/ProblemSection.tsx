import { siteContent } from '../content/siteContent'

export function ProblemSection() {
  return (
    <section className="section section-light problem" aria-labelledby="problem-title">
      <div className="section-number">01</div>
      <div className="section-lead">
        <p className="eyebrow">O ponto cego</p>
        <h2 id="problem-title">Nem todo desvio acontece onde alguém está olhando.</h2>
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
    </section>
  )
}
