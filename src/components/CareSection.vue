<script setup>
import AppIcon from './AppIcon.vue'
import PriceCard from './PriceCard.vue'
</script>

<template>
  <section class="section care-section">
    <div class="container care-layout">
      <div class="care-copy">
        <p class="eyebrow">Cuidado que continua</p>
        <h2>Saia da consulta entendendo o que fazer.</h2>
        <p class="lead">
          A ideia é que você participe das decisões sobre a sua saúde e tenha
          clareza sobre os próximos passos.
        </p>
        <div class="feature-line">
          <AppIcon name="clipboard" />
          <div>
            <h3>Orientações por escrito</h3>
            <p>
              Um registro em linguagem simples do que foi conversado e
              combinado.
            </p>
          </div>
        </div>
        <div class="feature-line">
          <AppIcon name="file" />
          <div>
            <h3>Resumo do cuidado</h3>
            <p>
              Informações clínicas organizadas para apoiar o acompanhamento,
              quando pertinente.
            </p>
          </div>
        </div>
        <div class="feature-line">
          <AppIcon name="shield" />
          <div>
            <h3>Encaminhamento responsável</h3>
            <p>
              Se o atendimento remoto não for adequado, você recebe orientação
              sobre o atendimento presencial.
            </p>
          </div>
        </div>
      </div>
      <PriceCard />
    </div>
  </section>
</template>
