<script setup lang="ts">
import { projects, statusLabels, useCarousel } from '../ts/Projects'

const { index, next, prev, goTo, positionOf, onKeydown, onPointerDown, onPointerUp, onSlideClick } =
  useCarousel(projects.length)
</script>

<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Projects</h2>

    <div
      class="carousel"
      role="group"
      aria-roledescription="carrossel"
      aria-label="Lista de projetos"
    >
      <div
        class="carousel__stage"
        tabindex="0"
        aria-live="polite"
        aria-label="Use as setas do teclado para trocar de projeto"
        @keydown="onKeydown"
        @pointerdown="onPointerDown"
        @pointerup="onPointerUp"
      >
        <article
          v-for="(p, i) in projects"
          :key="p.id"
          class="card"
          :data-pos="positionOf(i)"
          role="group"
          aria-roledescription="slide"
          :aria-label="`${i + 1} de ${projects.length}`"
          :aria-hidden="positionOf(i) !== 'active'"
        >
          <a
            :href="p.link"
            target="_blank"
            rel="noopener noreferrer"
            class="card__link"
            :tabindex="positionOf(i) === 'active' ? 0 : -1"
            @click="onSlideClick($event, positionOf(i))"
          >
            <div class="card__media" :style="{ '--img': `url(${p.image})` }">
              <img
                :src="p.image"
                :alt="`Captura de tela do projeto ${p.title}`"
                class="card__img"
                draggable="false"
              />
            </div>

            <div class="card__info">
              <div class="card__head">
                <h3 class="card__title">{{ p.title }}</h3>
                <span class="card__status" :class="`card__status--${p.status}`">
                  {{ statusLabels[p.status] }}
                </span>
              </div>
              <p class="card__desc">{{ p.description }}</p>
              <ul class="card__tags" aria-label="Tecnologias utilizadas">
                <li v-for="t in p.tags" :key="t">{{ t }}</li>
              </ul>
            </div>
          </a>
        </article>
      </div>

      <template v-if="projects.length > 1">
        <button
          type="button"
          class="carousel__btn carousel__btn--prev"
          aria-label="Projeto anterior"
          @click="prev"
        >
          <span aria-hidden="true">‹</span>
        </button>

        <button
          type="button"
          class="carousel__btn carousel__btn--next"
          aria-label="Próximo projeto"
          @click="next"
        >
          <span aria-hidden="true">›</span>
        </button>

        <div class="carousel__dots">
          <button
            v-for="(p, i) in projects"
            :key="p.id"
            type="button"
            class="carousel__dot"
            :class="{ 'is-active': i === index }"
            :aria-label="`Ir para ${p.title}`"
            :aria-current="i === index"
            @click="goTo(i)"
          />
        </div>
      </template>
    </div>
  </section>
</template>

<style lang="scss" src="../scss/Projects.scss"></style>