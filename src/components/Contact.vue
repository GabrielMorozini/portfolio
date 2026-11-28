<script lang="ts" src="../ts/Contact.ts"></script>

<template>
  <section id="contact" class="contact" aria-labelledby="contact-title">
    <h3 id="contact-title" class="contact__title">Contact me</h3>

    <article class="contact__card">
      <figure class="profile">
        <img class="profile__image" src="../assets/images/0ccd0630-2e31-4284-b4c8-88342ae6fa36.png" :alt="name" />
        <figcaption>
          <p class="profile__name">{{ name }}</p>
          <p class="profile__status">{{ status }}</p>
        </figcaption>
      </figure>

      <section class="code-window" aria-label="Contact options">
        <header class="code-window__tabs" aria-hidden="true">
          <p class="code-window__tab">contact.js</p>
        </header>

        <ol class="code-window__lines">
          <li class="code-window__line">
            <code>
              <span class="token--comment">// contact.js</span>
            </code>
          </li>

          <li class="code-window__line">
            <code>
              <span class="token--keyword">const</span> 
              <span class="token--variable">contact</span> = {
            </code>
          </li>

          <li class="code-window__line code-window__line--indented">
            <code>
              <span class="token--variable">name</span>: 
              <span class="token--string">"{{ name }}"</span>,
            </code>
          </li>
          <li class="code-window__line code-window__line--indented">
            <code>
              <span class="token--variable">status</span>: 
              <span class="token--string">"{{ status }}"</span>,
            </code>
          </li>

          <li class="code-window__line code-window__line--indented">
            <code>
              <span class="token--variable">channels</span>: 

              <template v-for="(channel, index) in contactChannels" :key="channel.id">
                <span class="token--string">"{{ channel.id }}"</span>
                <template v-if="index < contactChannels.length - 1">, </template>
</template>,
</code>
          </li>

          <li class="code-window__line">
            <code>}</code>
          </li>

          <li class="code-window__line" aria-hidden="true"></li>

          <li class="code-window__line">
            <code>
    <span class="token--comment">// choose how you prefer to reach me</span>
  </code>
          </li>
          <li class="code-window__line">
            <code>
    <span class="token--variable">contact</span>.
    <span class="token--function">open</span>(
    <span class="token--string">"{{ activeChannel }}"</span>)
  </code>
          </li>
        </ol>

        <address>
          <ul class="code-window__actions">
            <li v-for="channel in contactChannels" :key="channel.id">
              <a class="code-window__button" :href="channel.href" :target="channel.external ? '_blank' : undefined"
                :rel="channel.external ? 'noopener noreferrer' : undefined" @mouseenter="hoveredChannel = channel.id"
                @mouseleave="hoveredChannel = null" @focus="hoveredChannel = channel.id" @blur="hoveredChannel = null">
                <SocialIcon class="code-window__icon" :name="channel.id" />
                {{ channel.label }}
              </a>
            </li>
          </ul>
        </address>

        <footer class="code-window__statusbar" aria-hidden="true">
          <small>UTF-8</small>
        </footer>
      </section>
    </article>
  </section>
</template>

<style lang="scss" src="../scss/Contact.scss"></style>