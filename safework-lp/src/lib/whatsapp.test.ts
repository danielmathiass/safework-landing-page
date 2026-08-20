import { describe, expect, it } from 'vitest'
import { createWhatsAppUrl } from './whatsapp'

describe('createWhatsAppUrl', () => {
  it('sanitizes the phone number and encodes the prefilled message', () => {
    expect(createWhatsAppUrl('+55 (98) 99999-9999', 'Olá SafeWork')).toBe(
      'https://wa.me/5598999999999?text=Ol%C3%A1%20SafeWork',
    )
  })
})
