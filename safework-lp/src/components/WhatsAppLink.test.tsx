import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { WhatsAppLink } from './WhatsAppLink'

describe('WhatsAppLink', () => {
  it('renders an accessible external WhatsApp link', () => {
    render(<WhatsAppLink location="hero">Conversar no WhatsApp</WhatsAppLink>)

    const link = screen.getByRole('link', { name: 'Conversar no WhatsApp' })

    expect(link).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\/\d+\?text=/))
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
    expect(link).toHaveAttribute('data-location', 'hero')
  })
})
