<script setup>
import PageHero from '../components/PageHero.vue'
import TextLink from '../components/TextLink.vue'
</script>

<template>
  <PageHero
    label="Página não encontrada"
    title="Vamos voltar ao início?"
    description="O endereço que você abriu não está disponível."
    ><TextLink
      href="/"
      label="Voltar à página inicial"
      class="button button-primary"
  /></PageHero>
</template>
