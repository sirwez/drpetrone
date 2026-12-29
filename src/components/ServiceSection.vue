<script setup>
import SectionHeading from './SectionHeading.vue'
import ServiceGrid from './ServiceGrid.vue'
</script>

<template>
  <section id="atendimentos" class="section">
    <div class="container">
      <SectionHeading
        label="Como posso ajudar"
        title="Em que você precisa de ajuda?"
        description="Atendo adultos e idosos em diferentes situações de saúde. Quando necessário, oriento a avaliação presencial ou especializada."
      /><ServiceGrid />
    </div>
  </section>
</template>
