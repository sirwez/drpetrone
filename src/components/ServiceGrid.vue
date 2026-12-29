<script setup>
import AppIcon from './AppIcon.vue'
import TextLink from './TextLink.vue'
import { services } from '../content.mjs'
defineProps({ hideSituationLinks: Boolean })
</script>

<template>
  <div class="service-grid">
    <article v-for="s in services" :key="s.title" class="service-card">
      <div class="icon-tile"><AppIcon :name="s.icon" /></div>
      <h3>{{ s.title }}</h3>
      <p>{{ s.description }}</p>
      <TextLink
        v-if="!hideSituationLinks || !s.href.includes('#situacoes')"
        :href="s.href"
        :label="s.link"
      />
    </article>
  </div>
</template>
