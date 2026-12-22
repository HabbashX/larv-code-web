<script setup lang="ts">
defineProps<{ id: string; title: string; sub?: string }>()
</script>

<template>
  <section :id="id" class="sec" :aria-labelledby="`${id}-title`">
    <div class="wrap sec__grid">
      <header class="sec__head">
        <h2 :id="`${id}-title`" class="h2">{{ title }}</h2>
        <p v-if="sub" class="sec__sub">{{ sub }}</p>
        <slot name="aside" />
      </header>
      <div class="sec__body">
        <slot />
      </div>
    </div>
  </section>
</template>
