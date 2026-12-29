<script setup>
import FinalCta from '../components/FinalCta.vue'
import Portrait from '../components/Portrait.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SocialLinks from '../components/SocialLinks.vue'
import TextLink from '../components/TextLink.vue'
import { site } from '../config.mjs'
const milestones = [
  [
    '2021 – 2024',
    'Universidade Federal do Delta do Parnaíba',
    'Início da formação médica, voltada também à comunidade, projetos de extensão e ligas acadêmicas.',
  ],
  [
    '2024 – 2026',
    'Universidade Federal do Piauí',
    'Continuidade da formação com vivências em enfermarias, ambulatórios e urgências.',
  ],
  [
    '2026',
    'Graduação em Medicina',
    'Conclusão do curso na UFPI e registro profissional no CRM-PI.',
  ],
  [
    'Hoje',
    'Atendimento e pesquisa',
    'Teleconsultas para adultos e idosos, estudo contínuo, pesquisa científica e produção de conteúdo.',
  ],
]
</script>

<template>
  <section class="page-hero">
    <div class="container about-page-grid">
      <div>
        <p class="eyebrow">Sobre o médico</p>
        <h1>Prazer, eu sou Petrone Bandeira.</h1>
        <p class="lead">
          Médico generalista formado pela UFPI, nascido em Teresina, no Piauí.
          Quero ajudar você a compreender sua saúde e tomar decisões de cuidado
          com mais informação.
        </p>
        <p class="muted">Médico · {{ site.crm }}</p>
        <TextLink
          external
          :href="site.cfm"
          label="Verificar meu registro no CFM"
          class="text-link"
        />
      </div>
      <div class="about-portrait">
        <Portrait
          file="petrone-retrato.webp"
          alt="Dr. Petrone Bandeira de jaleco"
        />
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container faq-layout">
      <div>
        <SectionHeading
          label="Formação"
          title="Minha trajetória"
          description="Da formação em comunidade à prática hospitalar, com interesse em pesquisa e educação em saúde."
        />
      </div>
      <div class="timeline">
        <article v-for="[year, title, description] in milestones" :key="year">
          <span>{{ year }}</span>
          <h3>{{ title }}</h3>
          <p>{{ description }}</p>
        </article>
      </div>
    </div>
  </section>
  <section class="section section-mist">
    <div class="container about-grid">
      <div class="about-image">
        <Portrait
          file="petrone-consultorio.webp"
          alt="Dr. Petrone Bandeira sentado à mesa"
        />
      </div>
      <div>
        <SectionHeading
          label="Minha maneira de trabalhar"
          title="Medicina com escuta e respeito."
          description="Durante a consulta, conversamos sobre a sua história, sua rotina e o que importa para você. As decisões são discutidas com clareza e, quando necessário, oriento o atendimento presencial."
        />
        <p>
          Também me dedico à pesquisa e à análise de dados em saúde, além de
          compartilhar conteúdos educativos nas redes sociais.
        </p>
        <TextLink
          href="/academico/"
          label="Pesquisa, publicações e livro"
        /><SocialLinks />
      </div>
    </div>
  </section>
  <FinalCta />
</template>
