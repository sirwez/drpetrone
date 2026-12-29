<script setup>
import { computed } from 'vue'
const props = defineProps({
  file: { type: String, required: true },
  alt: { type: String, required: true },
  priority: Boolean,
})
const landscape = computed(() => props.file.includes('consultorio'))
</script>
<template>
  <img
    :src="'/images/' + file"
    :alt="alt"
    :width="landscape ? 439 : 500"
    :height="landscape ? 293 : 750"
    :fetchpriority="priority ? 'high' : undefined"
    :loading="priority ? undefined : 'lazy'"
    decoding="async"
  />
</template>
