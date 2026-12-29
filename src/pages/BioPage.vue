<script setup>
import AppIcon from '../components/AppIcon.vue'
import ContactButton from '../components/ContactButton.vue'
import Portrait from '../components/Portrait.vue'
import SocialLinks from '../components/SocialLinks.vue'
import { site } from '../config.mjs'
const bioLinks = [
  ['/teleconsulta/', 'Como funciona a consulta', 'video'],
  ['/#atendimentos', 'Em quais situações posso ajudar?', 'stethoscope'],
  ['/renovacao-de-receita/', 'Renovação de receita', 'pill'],
  ['/check-up/', 'Check-up e prevenção', 'heart'],
  ['/sobre/', 'Minha formação e trajetória', 'user'],
  ['/blog/', 'Blog de saúde', 'book'],
  ['/academico/', 'Pesquisa, artigos e livro', 'file'],
]
</script>

<template>
  <main id="conteudo" class="bio-page">
    <div class="bio-inner">
      <a class="bio-back" href="/"><AppIcon name="arrow" /> Site completo</a>
      <div class="bio-profile">
        <Portrait file="petrone-retrato.webp" alt="Dr. Petrone Bandeira" />
        <h1>Dr. Petrone Bandeira</h1>
        <p>Médico generalista · {{ site.crm }}</p>
      </div>
      <div class="bio-intro">
        <h2>Consulta online para adultos e idosos.</h2>
        <p>
          Avaliação de sintomas, exames e acompanhamento da saúde. Também atendo
          à noite e nos finais de semana, conforme disponibilidade.
        </p>
        <ContactButton
          label="Consultar valor e horários"
          class="button button-light button-wide"
          source="bio"
        />
      </div>
      <div class="bio-links">
        <a v-for="[url, label, icon] in bioLinks" :key="url" :href="url"
          ><AppIcon :name="icon" /><span>{{ label }}</span
          ><AppIcon name="arrow"
        /></a>
      </div>
      <SocialLinks />
      <p class="bio-foot">
        Em caso de urgência, procure atendimento imediato ou ligue 192.
      </p>
    </div>
  </main>
</template>
