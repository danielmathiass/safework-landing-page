import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { App } from './App'

afterEach(cleanup)

describe('SafeWork landing page', () => {
  it('applies the deep-tech visual system without replacing the interactive hero', () => {
    const { container } = render(<App />)

    expect(container.firstElementChild).toHaveAttribute(
      'data-theme',
      'safework-deep-tech',
    )
    expect(document.querySelector('.hero canvas')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'De câmera a prevenção.' }),
    ).toBeInTheDocument()
  })

  it('does not render section page counters', () => {
    const { container } = render(<App />)

    expect(container.querySelector('.section-number')).not.toBeInTheDocument()
  })

  it('renders the conversion narrative and valid navigation targets', () => {
    render(<App />)

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'De câmera a prevenção.' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Ninguém consegue estar em todos os lugares ao mesmo tempo.')).toBeInTheDocument()
    expect(document.querySelector('#problema')).toBeInTheDocument()
    expect(document.querySelector('#como-funciona')).toBeInTheDocument()
    expect(document.querySelector('#solucao')).toBeInTheDocument()
    expect(document.querySelector('#sobre')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /WhatsApp|conversa/i }).length).toBeGreaterThan(1)
  })

  it('keeps the focused landing-page journey only', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /3\.644 mortes no trabalho formal/i })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'É inteligência construída para SST.' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Entregamos o que merece sua atenção.' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Você continua operando a fábrica. A SafeWork cuida da análise.' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Construída para operações onde segurança não pode depender de sorte.' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'O acidente mais caro é o que poderia ter sido evitado.' })).not.toBeInTheDocument()
  })
})
