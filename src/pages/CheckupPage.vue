<script setup>
import FinalCta from '../components/FinalCta.vue'
import PageHero from '../components/PageHero.vue'
import PriceCard from '../components/PriceCard.vue'
import TextLink from '../components/TextLink.vue'
import { site } from '../config.mjs'
</script>

<template>
  <PageHero
    label="Prevenção e check-up"
    title="Quero organizar meus cuidados de saúde."
    description="Uma conversa sobre prevenção, histórico de saúde e a necessidade de exames."
  />
  <section class="section">
    <div class="container article-layout">
      <article class="prose">
        <h2>Como o atendimento pode ajudar?</h2>
        <p>
          Um check-up começa com uma avaliação da história, dos hábitos, dos
          cuidados que você já realiza e dos fatores que precisam de atenção. Os
          exames são definidos individualmente, quando indicados.
        </p>
        <h2>O que levar para a consulta?</h2>
        <ul>
          <li>Resultados de exames anteriores, se tiver.</li>
          <li>Lista de medicamentos em uso.</li>
          <li>Dúvidas e questões que gostaria de conversar com o médico.</li>
        </ul>
        <h2>É possível fazer por vídeo?</h2>
        <p>
          A consulta remota pode ser um primeiro passo. Caso seja necessária
          avaliação física presencial, o médico orientará como prosseguir.
        </p>
        <p>
          <TextLink
            external
            :href="site.originalSite + '/check-up/'"
            label="Ler o artigo completo no blog original"
          />
        </p>
      </article>
      <aside class="article-aside"><PriceCard /></aside>
    </div>
  </section>
  <FinalCta />
</template>
