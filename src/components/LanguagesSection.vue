<script setup lang="ts">
import { content } from '@/i18n'

import SectionHead from './SectionHead.vue'

const c = content
</script>

<template>
  <section class="sec" id="languages">
    <div class="wrap">
      <SectionHead
        :num="c.languages.num"
        :label="c.languages.label"
        :title="c.languages.title"
        :sub="c.languages.sub"
      />

      <ul class="lang-grid">
        <li v-for="lang in c.languages.tiles" :key="lang.icon" class="lang-grid__cell">
          <img
            :src="`icons/app/${lang.icon}.svg`"
            :alt="`${lang.name} logo`"
            width="26"
            height="26"
            loading="lazy"
            decoding="async"
          />
          <span>{{ lang.name }}</span>
        </li>
      </ul>

      <div class="langs__meta">
        <p>{{ c.languages.also }}</p>
        <p>{{ c.languages.databases }}</p>
        <p>{{ c.languages.buildTools }}</p>
      </div>
      <p class="langs__note mono">{{ c.languages.note }}</p>
    </div>
  </section>
</template>
