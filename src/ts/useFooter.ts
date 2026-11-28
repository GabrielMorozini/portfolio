import { footerChannels } from '@/ts/Contacts'
import { profile } from '@/ts/Profile'
import { navLinks } from '@/ts/NavLinks'

export function useFooter() {
  const { name, role } = profile
  const year = new Date().getFullYear()

  function scrollToTop() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return { name, role, year, navLinks, footerChannels, scrollToTop }
}