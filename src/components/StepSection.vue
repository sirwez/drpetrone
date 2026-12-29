<script setup>
import AppIcon from './AppIcon.vue'
import SectionHeading from './SectionHeading.vue'
import TextLink from './TextLink.vue'
import { steps } from '../content.mjs'
defineProps({ showDetails: { type: Boolean, default: true } })
</script>

<template>
  <section class="section section-mist" id="como-funciona">
    <div class="container">
      <SectionHeading
        label="Como funciona"
        title="Sua consulta em três passos."
        description="Você só precisa de um celular ou computador, internet e um ambiente reservado."
      />
      <div class="steps">
        <article v-for="(s, i) in steps" :key="s.title" class="step">
          <div class="step-top">
            <span class="step-icon"><AppIcon :name="s.icon" /></span
            ><span class="step-number">0{{ i + 1 }}</span>
          </div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </article>
      </div>
      <div v-if="showDetails" class="section-action">
        <TextLink href="/teleconsulta/" label="Veja os detalhes da consulta" />
      </div>
    </div>
  </section>
</template>
