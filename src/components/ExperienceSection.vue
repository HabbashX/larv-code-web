<script setup lang="ts">
import { EXPERIENCE } from '@/content/site'

import RichText from './RichText.vue'
</script>

<template>
  <section class="sec xp" id="experience">
    <div class="wrap">
      <header class="sec__head">
        <p class="sec__label mono">
          <span>{{ EXPERIENCE.num }}</span>
          {{ EXPERIENCE.label }}
        </p>
        <div class="sec__intro">
          <h2 class="h2">{{ EXPERIENCE.title }}</h2>
        </div>
      </header>

      <div class="xp__grid">
        <article v-for="(item, i) in EXPERIENCE.items" :key="item.t" class="xp__item reveal" v-reveal>
          <span class="xp__num mono">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ item.t }}</h3>
          <p><RichText :text="item.b" /></p>
        </article>
      </div>
    </div>
  </section>
</template>
