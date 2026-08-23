import type { MouseEventHandler, ReactNode } from 'react'
import { siteContent } from '../content/siteContent'
import { createWhatsAppUrl } from '../lib/whatsapp'

type WhatsAppLinkProps = {
  children: ReactNode
  className?: string
  location: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
}

export function WhatsAppLink({ children, className, location, onClick }: WhatsAppLinkProps) {
  const { phone, message } = siteContent.contact

  return (
    <a
      className={className}
      data-location={location}
      href={createWhatsAppUrl(phone, message)}
      onClick={onClick}
      rel="noreferrer"
      target="_blank"
    >
      {children}
    </a>
  )
}
