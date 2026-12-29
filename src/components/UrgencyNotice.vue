<script setup>
import AppIcon from './AppIcon.vue'
</script>

<template>
  <aside class="urgency" aria-label="Aviso sobre urgências">
    <AppIcon name="alert" />
    <div>
      <strong>Em caso de urgência ou emergência</strong>
      <p>
        A teleconsulta não substitui atendimento imediato. Procure um
        pronto-socorro ou ligue <a href="tel:192">192 (SAMU)</a>.
      </p>
    </div>
  </aside>
</template>
