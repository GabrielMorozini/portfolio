<script setup lang="ts">
import { navLinks } from '@/ts/NavLinks'
</script>

<template>
  <nav class="header__nav" aria-label="Navegação principal">
    <ul>
      <li v-for="item in navLinks" :key="item.href">
        <a :href="item.href">{{ item.label }}</a>
      </li>
    </ul>
  </nav>
</template>