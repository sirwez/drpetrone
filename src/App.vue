<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import ContactButton from './components/ContactButton.vue'
import { getPage } from './routes.js'

const props = defineProps({ path: { type: String, required: true } })
const page = getPage(props.path)
</script>

<template>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <component :is="page.component" v-if="page.bioPage" />
  <template v-else>
    <SiteHeader :path="page.path" />
    <main id="conteudo">
      <component :is="page.component" />
    </main>
    <SiteFooter />
    <div class="mobile-contact">
      <ContactButton
        label="Consultar valor e horários"
        class="button button-primary button-wide"
        source="mobile-sticky"
      />
    </div>
  </template>
</template>
