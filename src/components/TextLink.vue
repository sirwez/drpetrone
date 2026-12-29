<script setup>
import AppIcon from './AppIcon.vue'
defineOptions({ inheritAttrs: false })
defineProps({
  href: { type: String, required: true },
  label: { type: String, required: true },
  symbol: { type: String, default: 'arrow' },
  external: Boolean,
})
</script>

<template>
  <a
    :class="$attrs.class || 'text-link'"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    >{{ label }}
    <AppIcon v-if="symbol || external" :name="external ? 'external' : symbol"
  /></a>
</template>
