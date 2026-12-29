<script setup>
import AppIcon from './AppIcon.vue'
import { site, whatsapp } from '../config.mjs'
defineOptions({ inheritAttrs: false })
defineProps({
  label: { type: String, default: 'Consultar horários' },
  source: { type: String, default: 'site' },
  message: String,
})
</script>

<template>
  <a
    :class="$attrs.class || 'button button-primary'"
    :data-contact="source"
    :href="whatsapp(message)"
    target="_blank"
    rel="noopener noreferrer"
    ><AppIcon name="chat" /><span>{{ label }}</span
    ><AppIcon name="arrow" class="button-arrow"
  /></a>
</template>
