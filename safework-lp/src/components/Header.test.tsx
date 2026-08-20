import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Header } from './Header'

describe('Header', () => {
  it('shows the primary navigation actions directly in the header', () => {
    render(<Header />)

    expect(screen.queryByRole('button', { name: /menu/i })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Como funciona' })).toHaveAttribute(
      'href',
      '#como-funciona',
    )
    expect(screen.getByRole('link', { name: 'Solução' })).toHaveAttribute('href', '#solucao')
    expect(screen.getByRole('link', { name: 'Benefícios' })).toHaveAttribute(
      'href',
      '#beneficios',
    )
    expect(screen.getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '#sobre')
    expect(screen.getByRole('link', { name: 'Conversar no WhatsApp' })).toBeVisible()
  })
})
