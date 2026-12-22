<script setup lang="ts">
defineProps<{ num: string; label: string; title: string; sub?: string; id?: string }>()
</script>

<template>
  <header class="sec__head">
    <p class="sec__label mono">
      <span>{{ num }}</span>
      {{ label }}
    </p>
    <div class="sec__intro">
      <h2 :id="id" class="h2">{{ title }}</h2>
      <p v-if="sub" class="sec__sub">{{ sub }}</p>
      <slot />
    </div>
  </header>
</template>
