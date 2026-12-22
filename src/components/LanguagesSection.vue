<script setup lang="ts">
import { content } from '@/i18n'

import SectionLayout from './SectionLayout.vue'

const c = content
</script>

<template>
  <SectionLayout id="languages" :title="c.languages.title" :sub="c.languages.sub" decor="a">
    <ul class="lang-grid">
      <li v-for="item in c.languages.tiles" :key="item.icon" class="lang-grid__cell">
        <img
          :src="`icons/app/${item.icon}.svg`"
          alt=""
          width="22"
          height="22"
          loading="lazy"
          decoding="async"
        />
        <span>{{ item.name }}</span>
      </li>
    </ul>

    <div class="langs__meta">
      <p>{{ c.languages.also }}</p>
      <p>{{ c.languages.databases }}</p>
      <p>{{ c.languages.buildTools }}</p>
    </div>
    <p class="sec__note">{{ c.languages.note }}</p>
  </SectionLayout>
</template>
