import { siteContent } from '../content/siteContent'

export function ProcessSection() {
  return (
    <section className="section section-light process" id="como-funciona" aria-labelledby="process-title">
      <div className="section-number">03</div>
      <div className="section-lead">
        <p className="eyebrow">Como funciona</p>
        <h2 id="process-title">Um processo simples, com decisão técnica no centro.</h2>
      </div>
      <ol className="process-list">
        {siteContent.process.map(([index, title, description]) => (
          <li key={index}>
            <span>{index}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
