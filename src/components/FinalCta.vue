<script setup>
import ContactButton from './ContactButton.vue'
import UrgencyNotice from './UrgencyNotice.vue'
</script>

<template>
  <section class="container final-wrap">
    <div class="final-cta">
      <div>
        <h2>Vamos conversar sobre sua saúde?</h2>
        <p>
          Consulta online para adultos e idosos. Consulte o valor e encontre um
          horário.
        </p>
      </div>
      <ContactButton
        label="Consultar horários"
        class="button button-light"
        source="footer-cta"
      />
    </div>
    <UrgencyNotice />
  </section>
</template>
