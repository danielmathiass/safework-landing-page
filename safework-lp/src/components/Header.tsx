import { siteContent } from '../content/siteContent'
import { WhatsAppLink } from './WhatsAppLink'

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="SafeWork — início">
        S<span className="site-name-style">A</span>FEWORK
      </a>

      <nav className="header-nav" aria-label="Navegação principal">
        {siteContent.navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
        <WhatsAppLink className="header-cta" location="header">
          Conversar no WhatsApp
        </WhatsAppLink>
      </nav>
    </header>
  )
}
