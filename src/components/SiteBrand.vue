<script setup>
import { site } from '../config.mjs'
</script>

<template>
  <a class="brand" href="/" aria-label="Dr. Petrone Bandeira — início"
    ><span class="brand-mark" aria-hidden="true">P<span>.</span></span
    ><span class="brand-word"
      ><strong>Petrone Bandeira</strong
      ><small>Médico · {{ site.crm }}</small></span
    ></a
  >
</template>
