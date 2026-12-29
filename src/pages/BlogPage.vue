<script setup>
import AppIcon from '../components/AppIcon.vue'
import FinalCta from '../components/FinalCta.vue'
import PageHero from '../components/PageHero.vue'
import PostGrid from '../components/PostGrid.vue'
import { computed, ref } from 'vue'
import { posts } from '../content.mjs'
const search = ref('')
const selected = ref('Todos')
const categories = ['Todos', ...new Set(posts.map((p) => p.category))]
const normalize = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
const filtered = computed(() =>
  posts.filter(
    (p) =>
      (selected.value === 'Todos' || p.category === selected.value) &&
      normalize([p.title, p.description, p.category].join(' ')).includes(
        normalize(search.value),
      ),
  ),
)
</script>

<template>
  <PageHero
    label="Blog de saúde"
    title="Entenda melhor a sua saúde."
    description="Uma seleção de textos sobre questões comuns de saúde, exames e consulta médica. O conteúdo é educativo e não substitui uma consulta."
  />
  <section class="section blog-section">
    <div class="container">
      <div class="blog-controls">
        <label for="blog-search">Buscar conteúdo</label>
        <div class="search-wrap">
          <AppIcon name="search" /><input
            id="blog-search"
            v-model="search"
            type="search"
            placeholder="Ex.: check-up, receitas, teleconsulta"
            autocomplete="off"
          />
        </div>
        <div class="category-list" role="group" aria-label="Filtrar por tema">
          <button
            v-for="category in categories"
            :key="category"
            class="category-chip"
            type="button"
            :aria-pressed="selected === category"
            :data-category-filter="category"
            @click="selected = category"
          >
            {{ category }}
          </button>
        </div>
        <p id="result-count" class="muted" aria-live="polite">
          {{ filtered.length }}
          {{ filtered.length === 1 ? 'conteúdo' : 'conteúdos' }}
        </p>
      </div>
      <PostGrid :items="filtered" />
      <p id="no-results" class="empty" :hidden="filtered.length !== 0">
        Nenhum conteúdo encontrado. Experimente outro termo.
      </p>
    </div>
  </section>
  <FinalCta />
</template>
