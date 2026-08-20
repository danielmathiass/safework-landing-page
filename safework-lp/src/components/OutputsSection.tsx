import { Circle } from '@phosphor-icons/react'
import { siteContent } from '../content/siteContent'

export function OutputsSection() {
  return (
    <section className="section section-dark outputs" aria-labelledby="outputs-title">
      <div className="section-number">04</div>
      <div className="section-lead">
        <p className="eyebrow light">Saídas estruturadas</p>
        <h2 id="outputs-title">Evidências que podem ser comparadas, discutidas e acompanhadas.</h2>
      </div>
      <div className="outputs-grid">
        <div className="metric-feature">
          <span className="metric-value">24</span>
          <span className="metric-label">recortes na amostra demonstrativa</span>
          <small>Dados ilustrativos — não representam operação real.</small>
        </div>
        <ul>
          {siteContent.outputs.map((output) => (
            <li key={output}>
              <Circle aria-hidden size={10} weight="fill" />
              {output}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
