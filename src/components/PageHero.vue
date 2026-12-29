<script setup>
defineProps({ label: String, title: String, description: String })
</script>

<template>
  <section class="page-hero">
    <div class="container narrow">
      <p class="eyebrow">{{ label }}</p>
      <h1>{{ title }}</h1>
      <p class="lead">{{ description }}</p>
      <slot />
    </div>
  </section>
</template>
