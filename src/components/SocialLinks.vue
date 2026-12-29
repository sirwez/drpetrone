<script setup>
import AppIcon from './AppIcon.vue'
import { site } from '../config.mjs'
</script>

<template>
  <div class="socials">
    <a
      :href="site.instagram"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
      ><AppIcon name="instagram" /></a
    ><a
      :href="site.tiktok"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="TikTok"
      ><span class="tiktok">♪</span></a
    ><a :href="'mailto:' + site.email" aria-label="E-mail"
      ><AppIcon name="mail"
    /></a>
  </div>
</template>
