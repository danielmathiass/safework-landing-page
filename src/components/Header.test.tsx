import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { Header } from './Header'

afterEach(cleanup)

describe('Header', () => {
  it('shows the primary navigation actions in the header', () => {
    render(<Header />)

    expect(screen.getByRole('link', { name: 'Problema' })).toHaveAttribute(
      'href',
      '#problema',
    )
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

    const navigationLabels = within(screen.getByRole('navigation'))
      .getAllByRole('link')
      .slice(0, 5)
      .map((link) => link.textContent)
    expect(navigationLabels).toEqual([
      'Problema',
      'Solução',
      'Como funciona',
      'Benefícios',
      'Sobre',
    ])
  })

  it('opens and closes the mobile navigation', async () => {
    const user = userEvent.setup()
    render(<Header />)

    const menuButton = screen.getByRole('button', { name: 'Abrir menu' })
    const navigation = screen.getByRole('navigation')

    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(navigation).toHaveAttribute('data-open', 'false')

    await user.click(menuButton)

    expect(screen.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(navigation).toHaveAttribute('data-open', 'true')

    await user.click(screen.getByRole('link', { name: 'Problema' }))

    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(navigation).toHaveAttribute('data-open', 'false')
  })

  it('closes the mobile navigation with Escape', async () => {
    const user = userEvent.setup()
    render(<Header />)

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    await user.keyboard('{Escape}')

    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('closes the mobile navigation when the WhatsApp action is selected', async () => {
    const user = userEvent.setup()
    render(<Header />)

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    await user.click(screen.getByRole('link', { name: 'Conversar no WhatsApp' }))

    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })
})
