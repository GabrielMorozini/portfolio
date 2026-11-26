<script setup lang="ts">
import '@/scss/Footer.scss'
import SocialIcon from '@/components/SocialIcon.vue'
import type { IconName } from '@/ts/Icons'
import { links } from '@/ts/Contatos'

interface Rede {
  label: string
  href: string
  icon: IconName
}

const nome = 'Gabriel Morozini'
const ano = new Date().getFullYear()

const redes: Rede[] = [
  { label: 'GitHub', href: links.github, icon: 'github' },
  { label: 'LinkedIn', href: links.linkedin, icon: 'linkedin' },
  { label: 'Instagram', href: links.instagram, icon: 'instagram' },
  { label: 'WhatsApp', href: links.whatsapp, icon: 'whatsapp' },
  { label: 'E-mail', href: links.email, icon: 'email' }
]

function voltarAoTopo() {
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduzirMovimento ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="contactme-footer">
    <div class="contactme-footer__inner">
      <div class="contactme-footer__id">
        <small class="contactme-footer__copy">© {{ ano }} {{ nome }}</small>
        <span class="contactme-footer__role">Desenvolvedor Full Stack</span>
      </div>

      <nav class="contactme-footer__nav" aria-label="Redes sociais">
        <a
          v-for="r in redes"
          :key="r.label"
          class="contactme-footer__link"
          :href="r.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          <SocialIcon class="contactme-footer__icon" :name="r.icon" />
          <span>{{ r.label }}</span>
        </a>

        <button
          type="button"
          class="contactme-footer__top"
          aria-label="Voltar ao topo"
          @click="voltarAoTopo"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M6 14l6-6 6 6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </nav>
    </div>
  </footer>
</template>