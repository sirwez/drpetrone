<script setup>
import FinalCta from '../components/FinalCta.vue'
import PageHero from '../components/PageHero.vue'
import PriceCard from '../components/PriceCard.vue'
import TextLink from '../components/TextLink.vue'
import { site } from '../config.mjs'
</script>

<template>
  <PageHero
    label="Acompanhamento e receitas"
    title="Precisa revisar seus medicamentos?"
    description="A renovação de receita começa por uma avaliação médica do tratamento e da sua situação atual."
  />
  <section class="section">
    <div class="container article-layout">
      <article class="prose">
        <h2>Como funciona?</h2>
        <p>
          Na consulta, o médico conversa sobre os medicamentos em uso, sua
          história de saúde e a necessidade de manter, revisar ou encaminhar seu
          cuidado.
        </p>
        <h2>O que levar?</h2>
        <ul>
          <li>Receitas anteriores, se disponíveis.</li>
          <li>Lista dos medicamentos em uso.</li>
          <li>Exames pertinentes e dúvidas que deseja esclarecer.</li>
        </ul>
        <h2>Agendar garante uma receita?</h2>
        <p>
          Não. A prescrição depende da avaliação clínica e das regras de cada
          medicamento. Algumas situações precisam de avaliação presencial.
        </p>
        <p>
          <TextLink
            external
            :href="site.originalSite + '/renovacao-de-receita/'"
            label="Ler o artigo completo no blog original"
          />
        </p>
      </article>
      <aside class="article-aside"><PriceCard /></aside>
    </div>
  </section>
  <FinalCta />
</template>
