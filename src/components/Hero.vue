<template>
    <section class="banner">
        <article class="main-content">

            <p class="eyebrow">
                // FULL STACK DEVELOPER
            </p>

            <h1>Gabriel</h1>

            <h2>Morozini</h2>

            <article>
                <h4 class="typewriter" :aria-label="fullText">
                    <!-- reserva a altura do texto completo, em qualquer largura de tela -->
                    <span class="ghost" aria-hidden="true">{{ fullText }}</span>
                    <span class="typed" aria-hidden="true">{{ typedText }}<span class="cursor"></span></span>
                </h4>
                <article class="social">
                    <a href="https://github.com/GabrielMorozini" target="_blank">
                        <img src="../assets/images/github.svg" alt="">Github
                    </a>
                    <a href="https://www.linkedin.com/in/gabriel-morozini-2aa28b251" target="_blank">
                        <img src="../assets/images/linkedin-teste.svg" alt="">Linkedin
                    </a>
                    <a href="https://www.instagram.com/dev_morozini/" target="_blank">
                        <img src="../assets/images/instagram.svg" alt="">Instagram
                    </a>
                </article>

                <!-- Download do currículo (PDF em public/curriculo-gabriel-morozini.pdf) -->
                <a
                    class="resume-btn"
                    href="/curriculo-gabriel-morozini.pdf"
                    download="Gabriel-Morozini-Resume.pdf"
                >
                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
                        <path d="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" fill="currentColor" />
                    </svg>
                    <span>Download resume</span>
                </a>
            </article>
        </article>
    </section>
</template>

<script lang="ts" src="../ts/Hero.ts"></script>

<style lang="scss" src="../scss/Hero.scss"></style>