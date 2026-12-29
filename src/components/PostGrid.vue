<script setup>
import TextLink from './TextLink.vue'
import { site } from '../config.mjs'
defineProps({ items: { type: Array, required: true } })
const localSlugs = ['teleconsulta', 'check-up', 'renovacao-de-receita']
const localPost = (post) => localSlugs.includes(post.slug)
</script>

<template>
  <div class="post-grid">
    <article
      v-for="p in items"
      :key="p.slug"
      class="post-card"
      :data-category="p.category"
      :data-search="[p.title, p.description, p.category].join(' ')"
    >
      <span class="post-category">{{ p.category }}</span>
      <h3>{{ p.title }}</h3>
      <p>{{ p.description }}</p>
      <TextLink
        v-if="localPost(p)"
        :href="'/' + p.slug + '/'"
        label="Ler mais"
      /><TextLink
        v-else
        :href="site.originalSite + '/' + p.slug + '/'"
        label="Ler artigo completo"
        external
      />
    </article>
  </div>
</template>
