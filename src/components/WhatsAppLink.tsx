import type { ReactNode } from 'react'
import { siteContent } from '../content/siteContent'
import { createWhatsAppUrl } from '../lib/whatsapp'

type WhatsAppLinkProps = {
  children: ReactNode
  className?: string
  location: string
}

export function WhatsAppLink({ children, className, location }: WhatsAppLinkProps) {
  const { phone, message } = siteContent.contact

  return (
    <a
      className={className}
      data-location={location}
      href={createWhatsAppUrl(phone, message)}
      rel="noreferrer"
      target="_blank"
    >
      {children}
    </a>
  )
}
