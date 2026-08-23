import { useEffect, useState } from 'react'
import { siteContent } from '../content/siteContent'
import { WhatsAppLink } from './WhatsAppLink'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const closeMenuWithEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.addEventListener('keydown', closeMenuWithEscape)
    return () => document.removeEventListener('keydown', closeMenuWithEscape)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="SafeWork — início" onClick={closeMenu}>
        SAFEWORK
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-controls="primary-navigation"
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      <nav
        id="primary-navigation"
        className="header-nav"
        aria-label="Navegação principal"
        data-open={isMenuOpen}
      >
        {siteContent.navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
        <WhatsAppLink className="header-cta" location="header" onClick={closeMenu}>
          Conversar no WhatsApp
        </WhatsAppLink>
      </nav>
    </header>
  )
}
