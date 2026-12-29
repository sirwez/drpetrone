<script setup>
import AppIcon from './AppIcon.vue'
import ContactButton from './ContactButton.vue'
import SiteBrand from './SiteBrand.vue'
import { ref, onMounted, onUnmounted } from 'vue'
defineProps({ path: String })
const nav = [
  ['/', '#atendimentos', 'Como posso ajudar'],
  ['/teleconsulta/', '', 'Teleconsulta'],
  ['/sobre/', '', 'Sobre'],
  ['/blog/', '', 'Blog'],
]
const open = ref(false)
const menuButton = ref(null)
let media
function closeMenu() {
  open.value = false
}
function escapeMenu(event) {
  if (event.key === 'Escape' && open.value) {
    closeMenu()
    menuButton.value?.focus()
  }
}
onMounted(() => {
  document.addEventListener('keydown', escapeMenu)
  media = window.matchMedia('(min-width: 901px)')
  media.addEventListener('change', closeMenu)
})
onUnmounted(() => {
  document.removeEventListener('keydown', escapeMenu)
  media?.removeEventListener('change', closeMenu)
})
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <SiteBrand /><button
        ref="menuButton"
        class="menu-toggle"
        :aria-label="open ? 'Fechar menu' : 'Abrir menu'"
        aria-controls="nav"
        :aria-expanded="open"
        @click="open = !open"
      >
        <AppIcon name="menu" />
      </button>
      <nav
        id="nav"
        class="navigation"
        :class="{ 'is-open': open }"
        aria-label="Menu principal"
      >
        <a
          v-for="[url, hash, label] in nav"
          :key="url"
          :href="url + hash"
          :aria-current="path === url && !hash ? 'page' : undefined"
          @click="closeMenu"
          >{{ label }}</a><a href="/#duvidas" @click="closeMenu">Dúvidas</a
        ><a
          class="nav-cta-mobile"
          href="/teleconsulta/#agendar"
          @click="closeMenu"
          >Agendar consulta</a
        >
      </nav>
      <div class="header-action">
        <ContactButton
          label="Agendar consulta"
          class="button button-small button-primary"
          source="header"
        />
      </div>
    </div>
  </header>
</template>
