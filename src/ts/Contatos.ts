// src/data/contatos.ts
// Fonte única dos links de contato — usada no Contact.vue e no Footer.vue.
// Para mudar um link, altere só aqui.

export const links = {
  github: 'https://github.com/GabrielMorozini',
  linkedin: 'https://www.linkedin.com/in/gabriel-morozini-2aa28b251/',
  instagram: 'https://www.instagram.com/dev_morozini/',
  whatsapp:
    'https://wa.me/5542984276920?text=Ol%C3%A1%20Gabriel!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar',
  email:
    'https://mail.google.com/mail/?view=cm&fs=1&to=gabriel.morozini.ti%40gmail.com&su=Contato%20atrav%C3%A9s%20do%20portf%C3%B3lio',
} as const

export interface Canal {
  id: 'email' | 'whatsapp' | 'instagram' | 'linkedin'
  label: string
  href: string
  externo: boolean
}

// Canais exibidos na seção "Contact me"
export const canais: Canal[] = [
  { id: 'email', label: 'E-mail', href: links.email, externo: true },
  { id: 'whatsapp', label: 'WhatsApp', href: links.whatsapp, externo: true },
  { id: 'instagram', label: 'Instagram', href: links.instagram, externo: true },
  { id: 'linkedin', label: 'LinkedIn', href: links.linkedin, externo: true },
]