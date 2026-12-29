<script setup>
import AppIcon from '../components/AppIcon.vue'
import ContactButton from '../components/ContactButton.vue'
import FinalCta from '../components/FinalCta.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import TextLink from '../components/TextLink.vue'
import { site } from '../config.mjs'
import { publications } from '../content.mjs'
</script>

<template>
  <PageHero
    label="Pesquisa e consultoria"
    title="Estatística e pesquisa em saúde."
    description="Além do atendimento médico, trabalho com análise de dados e consultoria em pesquisa para estudantes, residentes e professores."
    ><ContactButton
      label="Consultar orçamento"
      source="academic"
      message="Olá, Dr. Petrone! Gostaria de saber mais sobre a consultoria em pesquisa e estatística."
  /></PageHero>
  <section class="section" id="estatistica">
    <div class="container detail-grid">
      <div>
        <SectionHeading
          label="Consultoria acadêmica"
          title="Apoio à análise de dados"
          description="A pesquisa e a autoria são suas. A consultoria ajuda na organização, análise e compreensão dos dados."
        />
        <p>
          O trabalho inclui discussão de métodos, construção de tabelas e
          figuras e explicações das escolhas estatísticas, de acordo com a
          necessidade do estudo.
        </p>
        <a
          class="text-link"
          :href="
            'mailto:' + site.email + '?subject=Consultoria%20em%20pesquisa'
          "
          >Converse por e-mail <AppIcon name="arrow"
        /></a>
      </div>
      <div class="detail-card">
        <h3>Para quem</h3>
        <ul class="checklist">
          <li><AppIcon name="check" /> Estudantes de graduação</li>
          <li><AppIcon name="check" /> Residentes</li>
          <li><AppIcon name="check" /> Professores e pesquisadores</li>
        </ul>
      </div>
    </div>
  </section>
  <section class="section section-mist" id="publicacoes">
    <div class="container">
      <SectionHeading
        label="Produção científica"
        title="Publicações selecionadas"
      />
      <div class="post-grid">
        <article
          v-for="[title, desc, meta, url] in publications"
          :key="url"
          class="post-card"
        >
          <span class="post-category">{{ meta }}</span>
          <h3>{{ title }}</h3>
          <p>{{ desc }}</p>
          <TextLink :href="url" label="Ler publicação" external />
        </article>
      </div>
      <p class="section-action">
        <TextLink
          external
          href="https://lattes.cnpq.br/9794454902584468"
          label="Ver currículo Lattes"
        />
      </p>
    </div>
  </section>
  <section class="section" id="livro">
    <div class="container detail-grid">
      <div>
        <SectionHeading
          label="Livro em preparação"
          title="Anatomia de uma Graduação em Medicina"
          description="Um relato sobre a formação médica, as experiências na universidade e os pacientes que marcaram essa trajetória."
        /><TextLink
          external
          :href="site.instagram"
          label="Acompanhar novidades no Instagram"
        />
      </div>
      <div class="book-cover" aria-label="Título do livro em preparação">
        <span>Petrone Bandeira</span>
        <p>Anatomia de uma<br />Graduação<br /><em>em Medicina</em></p>
        <small>Livro em preparação</small>
      </div>
    </div>
  </section>
  <FinalCta />
</template>
