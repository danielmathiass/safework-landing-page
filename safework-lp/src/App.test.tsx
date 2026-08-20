import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { App } from './App'

describe('SafeWork landing page', () => {
  it('renders the conversion narrative and valid navigation targets', () => {
    render(<App />)

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Visão aplicada à prevenção' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Nem todo desvio acontece onde alguém está olhando.')).toBeInTheDocument()
    expect(document.querySelector('#como-funciona')).toBeInTheDocument()
    expect(document.querySelector('#solucao')).toBeInTheDocument()
    expect(document.querySelector('#sobre')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /WhatsApp|conversa/i }).length).toBeGreaterThan(1)
  })
})
