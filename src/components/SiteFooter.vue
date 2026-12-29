<script setup>
import AppIcon from './AppIcon.vue'
import SiteBrand from './SiteBrand.vue'
import SocialLinks from './SocialLinks.vue'
import { site, whatsapp } from '../config.mjs'
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <SiteBrand />
          <p>
            Atendimento médico online para adultos e idosos em todo o Brasil.
          </p>
          <SocialLinks />
        </div>
        <div>
          <h2>Atendimento</h2>
          <a href="/#atendimentos">Como posso ajudar</a
          ><a href="/teleconsulta/">Teleconsulta</a
          ><a href="/#duvidas">Dúvidas frequentes</a
          ><a href="/devolucao/">Cancelamento e devolução</a>
        </div>
        <div>
          <h2>Conheça</h2>
          <a href="/sobre/">Sobre o médico</a><a href="/blog/">Blog de saúde</a
          ><a href="/academico/">Pesquisa e consultoria</a
          ><a href="/bio/">Links das redes sociais</a>
        </div>
        <div>
          <h2>Contato</h2>
          <a :href="whatsapp()" target="_blank" rel="noopener noreferrer">{{
            site.phoneDisplay
          }}</a><a :href="'mailto:' + site.email">{{ site.email }}</a
          ><a href="/privacidade/">Privacidade</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span
          >© {{ site.copyrightYear }} {{ site.legalName }} · Médico ·
          {{ site.crm }}</span
        ><a :href="site.cfm" target="_blank" rel="noopener noreferrer"
          >Consultar registro no CFM <AppIcon name="external"
        /></a>
      </div>
    </div>
  </footer>
</template>
