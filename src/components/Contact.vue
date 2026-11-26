<script setup lang="ts">
import SocialIcon from '@/components/SocialIcon.vue'
import { computed, ref } from 'vue'
import { canais, type Canal } from '@/ts/Contatos'

// ====== DADOS DO CONTATO ======
const nome = 'Gabriel Morozini'
const status = 'disponível'

const hover = ref<Canal['id'] | null>(null)
const canalAtual = computed(() => hover.value ?? '...')
</script>

<template>
  <section class="contactme">
    <h3>Contact me</h3>

    <section class="contactme-area">
      <section class="profile">
        <article>
          <img src="../assets/images/0ccd0630-2e31-4284-b4c8-88342ae6fa36.png" alt="Gabriel Morozini" />
          <small>Gabriel Morozini</small>
          <article class="availability">
            <div class="status"></div>
            <h6>disponível</h6>
          </article>
        </article>
      </section>

      <section class="options-field">
        <div class="vsc" role="region" aria-label="Formas de contato">
          <!-- Barra de abas -->
          <div class="vsc-tabs">
            <div class="vsc-tab">
              <span class="vsc-tab-icon">JS</span>
              <span>contato.js</span>
              <span class="vsc-tab-close" aria-hidden="true">×</span>
            </div>
          </div>

          <!-- Editor -->
          <div class="vsc-editor">
            <div class="vsc-gutter" aria-hidden="true">
              <span v-for="n in 9" :key="n">{{ n }}</span>
            </div>

            <div class="vsc-code">
              <p><span class="c">// contato.js</span></p>
              <p><span class="k">const</span> <span class="v">contato</span> <span class="o">=</span> {</p>
              <p class="ind">
                <span class="p">nome</span>: <span class="s">"{{ nome }}"</span>,
              </p>
              <p class="ind">
                <span class="p">status</span>: <span class="s">"{{ status }}"</span>,
              </p>
              <p class="ind">
                <span class="p">canais</span>: [<template v-for="(c, i) in canais" :key="c.id"><span class="s">"{{ c.id
                    }}"</span><template v-if="i < canais.length - 1">, </template></template>],
              </p>
              <p>}</p>
              <p>&nbsp;</p>
              <p><span class="c">// escolha como prefere falar comigo</span></p>
              <p>
                <span class="v">contato</span>.<span class="f">abrir</span>(<span class="s">"{{ canalAtual
                  }}"</span>)<span class="caret" aria-hidden="true"></span>
              </p>

              <!-- Botões de contato -->
              <div class="vsc-actions">
                <a v-for="c in canais" :key="c.id" class="vsc-btn" :href="c.href"
                  :target="c.externo ? '_blank' : undefined" :rel="c.externo ? 'noopener noreferrer' : undefined"
                  @mouseenter="hover = c.id" @mouseleave="hover = null" @focus="hover = c.id" @blur="hover = null">
                  <SocialIcon class="vsc-ico" :name="c.id" />
                  <span>{{ c.label }}</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Barra de status -->
          <div class="vsc-status">
            <span class="vsc-status-right">UTF-8</span>
          </div>
        </div>
      </section>
    </section>
  </section>
</template>

<style lang="scss" src="../scss/Contact.scss"></style>