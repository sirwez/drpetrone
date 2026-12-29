<script setup>
import AppIcon from '../components/AppIcon.vue'
import CareSection from '../components/CareSection.vue'
import ContactButton from '../components/ContactButton.vue'
import FaqSection from '../components/FaqSection.vue'
import FinalCta from '../components/FinalCta.vue'
import Portrait from '../components/Portrait.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ServiceGrid from '../components/ServiceGrid.vue'
import StepSection from '../components/StepSection.vue'
import TextLink from '../components/TextLink.vue'
import { site, priceLabel } from '../config.mjs'
import { faqs } from '../content.mjs'
</script>

<template>
  <section class="page-hero tele-hero">
    <div class="container tele-grid">
      <div>
        <p class="eyebrow">Atendimento médico online</p>
        <h1>Cuide da sua saúde sem sair de casa.</h1>
        <p class="lead">
          Consulta por vídeo com médico generalista para adultos e idosos, com
          tempo para conversar sobre sua saúde e entender as orientações.
        </p>
        <div class="tele-facts">
          <span><AppIcon name="globe" /> Todo o Brasil</span
          ><span><AppIcon name="clock" /> Horários flexíveis</span>
        </div>
        <div class="hero-actions">
          <ContactButton
            label="Consultar valor e horários"
            class="button button-primary"
            source="teleconsulta-hero"
          /><TextLink
            href="#como-funciona"
            label="Como funciona"
            class="button button-outline"
          />
        </div>
      </div>
      <div class="tele-info">
        <div class="doctor-mini">
          <Portrait file="petrone-retrato.webp" alt="Dr. Petrone Bandeira" />
          <div>
            <strong>Dr. Petrone Bandeira</strong><span>Médico generalista</span
            ><small>{{ site.crm }}</small>
          </div>
        </div>
        <hr />
        <div class="tele-info-price">
          <small>Consulta particular</small><strong>{{ priceLabel }}</strong>
        </div>
        <p>Via Google Meet · Pagamento por Pix · Retorno em até 30 dias.</p>
        <TextLink href="#agendar" label="Ver condições" class="text-link" />
      </div>
    </div>
  </section>
  <section id="situacoes" class="section">
    <div class="container">
      <SectionHeading
        label="Para quem é"
        title="Quando procurar este atendimento?"
        description="Para adultos e idosos com necessidades de saúde que podem ser avaliadas remotamente."
      /><ServiceGrid hide-situation-links />
      <div class="inline-note">
        <AppIcon name="shield" />
        <p>
          Se for necessário exame presencial ou avaliação especializada, o
          médico orientará os próximos passos. A teleconsulta tem limites e não
          atende urgências.
        </p>
      </div>
    </div>
  </section>
  <StepSection :show-details="false" /><CareSection /><FaqSection
    :items="faqs"
  /><FinalCta />
</template>
