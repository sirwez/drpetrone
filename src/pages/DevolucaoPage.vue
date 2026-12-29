<script setup>
import ContactButton from '../components/ContactButton.vue'
import FinalCta from '../components/FinalCta.vue'
import PageHero from '../components/PageHero.vue'
import TextLink from '../components/TextLink.vue'
import { site } from '../config.mjs'
</script>

<template>
  <PageHero
    label="Condições do atendimento"
    title="Cancelamento e devolução."
    description="Conheça as condições de pagamento e as situações de remarcação ou devolução antes de confirmar sua consulta."
  />
  <section class="section">
    <div class="container narrow prose">
      <h2>Pagamento e remarcação</h2>
      <p>
        O pagamento é realizado por Pix antes do início da consulta. Se o
        atendimento não acontecer, a política divulgada prevê devolução integral
        ou remarcação.
      </p>
      <div class="policy-table">
        <table>
          <thead>
            <tr>
              <th scope="col">Situação</th>
              <th scope="col">Condição</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cancelamento ou falta antes da consulta</td>
              <td>Devolução integral ou remarcação</td>
            </tr>
            <tr>
              <td>
                Urgência identificada ou impossibilidade de concluir por vídeo
              </td>
              <td>Devolução integral e orientação sobre atendimento</td>
            </tr>
            <tr>
              <td>Falha técnica que impede a consulta</td>
              <td>Devolução integral ou remarcação</td>
            </tr>
            <tr>
              <td>Consulta concluída</td>
              <td>
                Sem devolução pelo insucesso do tratamento, preservados os
                direitos legais
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Quando a consulta é considerada concluída?</h2>
      <p>
        Quando há avaliação médica e orientação dos próximos passos. Um
        encaminhamento presencial ou a outro profissional pode fazer parte de
        uma consulta concluída.
      </p>
      <h2>Como solicitar?</h2>
      <p>
        Entre em contato pelo WhatsApp com seu nome e a data da consulta. A
        política de atendimento prevê devolução em até cinco dias úteis. Não
        inclua dados de saúde na mensagem administrativa.
      </p>
      <h2>Retorno e recibo</h2>
      <p>
        Inclui retorno em até 30 dias, conforme as condições da consulta. O
        recibo pelo Receita Saúde pode ser usado para solicitar reembolso,
        sujeito às regras do plano.
      </p>
      <p>
        Este é um resumo das condições de atendimento. Consulte a política
        completa e confirme as condições antes do pagamento. Os direitos
        previstos na legislação permanecem preservados.
      </p>
      <TextLink
        external
        :href="site.originalSite + '/devolucao/'"
        label="Consultar a política completa"
      /><ContactButton
        label="Falar pelo WhatsApp"
        class="button button-primary"
        source="policy"
      />
    </div>
  </section>
  <FinalCta />
</template>
