<script setup lang="ts">
import { LANGUAGES } from '@/content/site'
</script>

<template>
  <section class="sec langs" id="languages">
    <div class="wrap">
      <header class="sec__head sec__head--tight">
        <p class="sec__label mono">
          <span>{{ LANGUAGES.num }}</span>
          {{ LANGUAGES.label }}
        </p>
        <div class="sec__intro">
          <h2 class="h2">{{ LANGUAGES.title }}</h2>
          <p class="sec__sub">{{ LANGUAGES.sub }}</p>
        </div>
      </header>

      <ul class="lang-grid">
        <li v-for="lang in LANGUAGES.tiles" :key="lang.icon" class="lang-grid__cell">
          <img :src="`icons/app/${lang.icon}.svg`" :alt="`${lang.name} logo`" width="28" height="28" loading="lazy" decoding="async" />
          <span>{{ lang.name }}</span>
        </li>
      </ul>

      <div class="langs__meta">
        <p>{{ LANGUAGES.also }}</p>
        <p>{{ LANGUAGES.databases }}</p>
        <p>{{ LANGUAGES.buildTools }}</p>
        <p class="langs__note mono">{{ LANGUAGES.note }}</p>
      </div>
    </div>
  </section>
</template>
