<script setup>
import AppIcon from './AppIcon.vue'
import ContactButton from './ContactButton.vue'
import { site, priceLabel } from '../config.mjs'
</script>

<template>
  <div class="price-card" id="agendar">
    <p class="eyebrow">Consulta particular</p>
    <h2>Valor e agendamento</h2>
    <div class="price-value">{{ priceLabel }}</div>
    <p class="price-note">
      {{
        site.price === null
          ? 'Consulte o valor e a disponibilidade antes de confirmar.'
          : 'Confirme o horário antes de efetuar o pagamento.'
      }}
    </p>
    <ul class="checklist">
      <li><AppIcon name="check" /> Consulta por vídeo, pelo Google Meet</li>
      <li><AppIcon name="check" /> Pagamento via Pix antes da consulta</li>
      <li><AppIcon name="check" /> Retorno em até 30 dias</li>
      <li><AppIcon name="check" /> Recibo pelo Receita Saúde</li>
    </ul>
    <ContactButton
      :label="
        site.price === null
          ? 'Consultar valor e horários'
          : 'Consultar horários'
      "
      class="button button-primary button-wide"
      source="price"
    /><a class="quiet-link" href="/devolucao/"
      >Ver condições de devolução e remarcação</a
    >
  </div>
</template>
