<script setup lang="ts">
import '@/scss/Footer.scss'
import SocialIcon from '@/components/SocialIcon.vue'
import { useFooter } from '@/ts/useFooter'

const { name, role, year, navLinks, footerChannels, scrollToTop } = useFooter()
</script>

<template>
  <footer class="contactme-footer">
    <section class="contactme-footer__inner">
      <article class="contactme-footer__id">
        <small class="contactme-footer__copy">© {{ year }} {{ name }}</small>
        <p class="contactme-footer__role">{{ role }}</p>
        <p class="contactme-footer__built">Built with Vue 3 + TypeScript + SCSS</p>
      </article>

      <nav class="contactme-footer__menu" aria-label="Footer navigation">
        <a v-for="item in navLinks" :key="item.href" :href="item.href">{{ item.label }}</a>
      </nav>

      <nav class="contactme-footer__nav" aria-label="Social links">
        <a
          v-for="channel in footerChannels"
          :key="channel.id"
          class="contactme-footer__link"
          :href="channel.href"
          :target="channel.external ? '_blank' : undefined"
          :rel="channel.external ? 'noopener noreferrer' : undefined"
          :aria-label="channel.label"
          :title="channel.label"
        >
          <SocialIcon class="contactme-footer__icon" :name="channel.id" />
        </a>

        <button type="button" class="contactme-footer__top" aria-label="Back to top" @click="scrollToTop">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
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
    </section>
  </footer>
</template>