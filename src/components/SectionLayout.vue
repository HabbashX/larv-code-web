<script setup lang="ts">
import GeoDecor from './GeoDecor.vue'

withDefaults(
  defineProps<{
    id: string
    title: string
    sub?: string
    decor?: 'a' | 'b' | 'c'
  }>(),
  { decor: 'a' },
)
</script>

<template>
  <section :id="id" class="sec" :aria-labelledby="`${id}-title`">
    <GeoDecor :variant="decor" />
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
