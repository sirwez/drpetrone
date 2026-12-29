<script setup>
import PageHero from '../components/PageHero.vue'
import { site } from '../config.mjs'
</script>

<template>
  <PageHero
    label="Privacidade"
    title="Sobre o uso deste site."
    description="Informações sobre navegação e os canais de contato."
  />
  <section class="section">
    <div class="container narrow prose">
      <h2>Navegação</h2>
      <p>
        Este site é informativo. Não possui formulário de dados clínicos,
        cadastro de pacientes, cookies de publicidade ou rastreadores de
        terceiros.
      </p>
      <h2>Contato externo</h2>
      <p>
        Ao acessar WhatsApp, redes sociais, Google Meet ou serviços externos,
        você passa a utilizar os ambientes desses serviços, sujeitos às próprias
        políticas. O site não solicita informações clínicas pelo link de
        agendamento.
      </p>
      <h2>Atendimento médico</h2>
      <p>
        As informações sobre privacidade, consentimento e tratamento de dados do
        atendimento devem ser informadas pelo profissional antes da consulta.
      </p>
      <h2>Contato</h2>
      <p>
        Para dúvidas sobre o atendimento e informações de privacidade, use o
        canal de contato do médico:
        <a :href="'mailto:' + site.email">{{ site.email }}</a>.
      </p>
    </div>
  </section>
</template>
