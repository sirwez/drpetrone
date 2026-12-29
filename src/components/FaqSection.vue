<script setup>
import AppIcon from './AppIcon.vue'
import SectionHeading from './SectionHeading.vue'
import TextLink from './TextLink.vue'
import { whatsapp } from '../config.mjs'
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <section id="duvidas" class="section">
    <div class="container faq-layout">
      <div>
        <SectionHeading
          label="Dúvidas frequentes"
          title="Antes de agendar"
          description="Encontre respostas para as perguntas mais comuns sobre o atendimento."
        />
        <div class="faq-contact">
          <AppIcon name="chat" />
          <div>
            <strong>Ficou outra dúvida?</strong>
            <p>
              <TextLink
                :href="whatsapp()"
                label="Fale pelo WhatsApp"
                class="text-link"
                symbol="arrow"
              />
            </p>
          </div>
        </div>
      </div>
      <div class="faq-list">
        <details v-for="item in items" :key="item.q">
          <summary>
            <span>{{ item.q }}</span><AppIcon name="plus" />
          </summary>
          <div class="answer">
            <p>{{ item.a }}</p>
            <TextLink v-if="item.href" :href="item.href" :label="item.link" />
          </div>
        </details>
      </div>
    </div>
  </section>
</template>
