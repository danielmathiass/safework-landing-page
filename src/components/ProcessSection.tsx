import { siteContent } from '../content/siteContent'

export function ProcessSection() {
  return (
    <section className="section section-light process" id="como-funciona" aria-labelledby="process-title">
      <div className="section-lead">
        <p className="eyebrow">Como funciona.</p>
        <h2 id="process-title">Da imagem à inteligência para SST<span className='dot-detail'>.</span></h2>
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
