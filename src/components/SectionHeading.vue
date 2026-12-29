<script setup>
defineProps({ label: String, title: String, description: String })
</script>

<template>
  <div class="section-heading">
    <p class="eyebrow">{{ label }}</p>
    <h2>{{ title }}</h2>
    <p v-if="description" class="lead">{{ description }}</p>
  </div>
</template>
