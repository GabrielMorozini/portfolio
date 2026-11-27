<script setup lang="ts">
import '@/scss/Footer.scss'
import SocialIcon from '@/components/SocialIcon.vue'
import { footerChannels } from '@/ts/Contacts'
import { profile } from '@/ts/Profile'
import { resume } from '@/ts/Resume'

const { name, role } = profile
const year = new Date().getFullYear()

function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="contactme-footer">
    <div class="contactme-footer__inner">
      <div class="contactme-footer__id">
        <small class="contactme-footer__copy">© {{ year }} {{ name }}</small>
        <span class="contactme-footer__role">{{ role }}</span>
      </div>

      <nav class="contactme-footer__nav" aria-label="Social links">
        <a
          class="contactme-footer__link contactme-footer__link--resume"
          :href="resume.href"
          :download="resume.fileName"
        >
          <SocialIcon class="contactme-footer__icon" name="download" />
          <span>{{ resume.label }}</span>
        </a>

        <a
          v-for="channel in footerChannels"
          :key="channel.id"
          class="contactme-footer__link"
          :href="channel.href"
          :target="channel.external ? '_blank' : undefined"
          :rel="channel.external ? 'noopener noreferrer' : undefined"
        >
          <SocialIcon class="contactme-footer__icon" :name="channel.id" />
          <span>{{ channel.label }}</span>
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
    </div>
  </footer>
</template>