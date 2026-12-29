<script setup>
import AppIcon from './AppIcon.vue'
import Portrait from './Portrait.vue'
import TextLink from './TextLink.vue'
import { site } from '../config.mjs'
</script>

<template>
  <section class="section about-preview">
    <div class="container about-grid">
      <div class="about-image">
        <Portrait
          file="petrone-consultorio.webp"
          alt="Dr. Petrone Bandeira sentado à mesa do consultório"
        />
      </div>
      <div class="about-copy">
        <p class="eyebrow">Conheça o médico</p>
        <h2>Prazer, eu sou Petrone.</h2>
        <p class="lead">
          Sou médico generalista, formado pela Universidade Federal do Piauí
          (UFPI). Minha formação passou pela UFDPar e pela UFPI, unindo
          experiências em comunidade e no hospital.
        </p>
        <p>
          Acredito em uma medicina que respeita a história de cada pessoa,
          conversa com clareza e considera sua vida como um todo.
        </p>
        <div class="credentials">
          <span><AppIcon name="shield" /> {{ site.crm }}</span
          ><span><AppIcon name="book" /> Formação na UFPI</span>
        </div>
        <TextLink href="/sobre/" label="Conheça minha formação e trajetória" />
        <TextLink
          external
          :href="site.cfm"
          label="Consultar registro profissional"
          class="quiet-link"
        />
      </div>
    </div>
  </section>
</template>
