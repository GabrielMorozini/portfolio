export type ChannelId = 'github' | 'linkedin' | 'instagram' | 'whatsapp' | 'email'

export interface Channel {
  id: ChannelId
  label: string
  href: string
  external: boolean
}

const channels: Record<ChannelId, Channel> = {
  github: {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/GabrielMorozini',
    external: true,
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/gabriel-morozini-2aa28b251/',
    external: true,
  },
  instagram: {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/dev_morozini/',
    external: true,
  },
  whatsapp: {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/5542984276920?text=Ol%C3%A1%20Gabriel!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar',
    external: true,
  },
  email: {
    id: 'email',
    label: 'E-mail',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=gabriel.morozini.ti%40gmail.com&su=Contato%20atrav%C3%A9s%20do%20portf%C3%B3lio',
    external: true,
  },
}

const pick = (ids: ChannelId[]): Channel[] => ids.map((id) => channels[id])

export const contactChannels = pick(['email', 'whatsapp', 'instagram', 'linkedin'])
export const footerChannels = pick(['github', 'linkedin', 'instagram', 'whatsapp', 'email'])