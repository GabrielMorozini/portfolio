<script setup lang="ts">
import { skills } from '../ts/Skill'
import { useInView } from '../ts/useInView'

const { target: sectionRef, isVisible } = useInView()
</script>

<template>
    <section id="skills" ref="sectionRef" class="skill" :class="{ 'is-visible': isVisible }">
        <svg width="0" height="0" style="position: absolute" aria-hidden="true">
            <filter id="outline-purple" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius="1.5" result="dilated" />
                <feComposite in="dilated" in2="SourceAlpha" operator="out" result="edge" />
                <feFlood flood-color="#6d3bff" />
                <feComposite in2="edge" operator="in" />
            </filter>
        </svg>

        <h2>Skill</h2>
        <section class="list">
            <article
                v-for="(skill, index) in skills"
                :key="skill.name"
                :data-tech="skill.tech"
                :style="{ '--i': index }"
            >
                <div class="icon">
                    <img class="icon__outline" :src="skill.src" alt="">
                    <img class="icon__color" :src="skill.src" alt="">
                </div>
                <h4>{{ skill.name }}</h4>
            </article>
        </section>
    </section>
</template>

<style lang="scss" src="../scss/Skill.scss"></style>