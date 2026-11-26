<script setup lang="ts">
import { icons, type IconName } from '@/ts/Icons'

withDefaults(
  defineProps<{
    name: IconName
    size?: number
  }>(),
  { size: 18 },
)
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="icons[name]" fill="currentColor" stroke="none" />
  </svg>
</template>