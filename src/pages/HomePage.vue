<script setup>
import AboutPreview from '../components/AboutPreview.vue'
import AppIcon from '../components/AppIcon.vue'
import CareSection from '../components/CareSection.vue'
import ContactButton from '../components/ContactButton.vue'
import FaqSection from '../components/FaqSection.vue'
import FinalCta from '../components/FinalCta.vue'
import Portrait from '../components/Portrait.vue'
import PostGrid from '../components/PostGrid.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ServiceSection from '../components/ServiceSection.vue'
import StepSection from '../components/StepSection.vue'
import TextLink from '../components/TextLink.vue'
import { site } from '../config.mjs'
import { faqs, posts } from '../content.mjs'
</script>

<template>
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">
          <span class="status-dot"></span> Consulta médica online · Todo o
          Brasil
        </p>
        <h1>Um médico para cuidar da sua saúde, <em>com clareza.</em></h1>
        <p class="hero-description">
          Avaliação de sintomas, exames, prevenção e acompanhamento da saúde de
          adultos e idosos. Uma consulta em que você pode conversar com calma e
          entender o próximo passo.
        </p>
        <div class="hero-actions">
          <ContactButton
            label="Consultar horários"
            class="button button-primary"
            source="home-hero"
          /><TextLink
            href="/#atendimentos"
            label="Como posso ajudar"
            class="button button-outline"
          />
        </div>
        <div class="hero-credentials">
          <span
            ><AppIcon name="shield" /> Médico generalista · {{ site.crm }}</span
          ><span><AppIcon name="clock" /> Horários flexíveis</span>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-photo-frame">
          <Portrait
            file="petrone-retrato.webp"
            alt="Dr. Petrone Bandeira de jaleco no consultório"
            class="hero-photo"
            priority
          />
        </div>
        <div class="portrait-caption">
          <div class="portrait-caption-mark">
            <AppIcon name="stethoscope" />
          </div>
          <div>
            <strong>Dr. Petrone Bandeira</strong
            ><span>Médico generalista · UFPI</span>
          </div>
          <span class="portrait-line"></span>
        </div>
      </div>
    </div>
  </section>
  <section class="trust-strip" aria-label="Informações do atendimento">
    <div class="container trust-grid">
      <div>
        <AppIcon name="video" /><span
          ><strong>Consulta por vídeo</strong
          ><small>De onde você estiver</small></span
        >
      </div>
      <div>
        <AppIcon name="calendar" /><span
          ><strong>Agenda flexível</strong
          ><small>Noite e finais de semana</small></span
        >
      </div>
      <div>
        <AppIcon name="clipboard" /><span
          ><strong>Próximos passos claros</strong
          ><small>Orientações e acompanhamento</small></span
        >
      </div>
    </div>
  </section>
  <ServiceSection /><StepSection /><CareSection /><AboutPreview /><FaqSection
    :items="faqs.slice(0, 7)"
  />
  <section class="section section-mist">
    <div class="container">
      <div class="split-heading">
        <SectionHeading
          label="Informação para cuidar melhor"
          title="Conversas sobre saúde"
          description="Textos para esclarecer dúvidas e compreender o atendimento."
        /><TextLink href="/blog/" label="Ver todos os textos" />
      </div>
      <PostGrid :items="[posts[5], posts[1], posts[0]]" />
    </div>
  </section>
  <FinalCta />
</template>
