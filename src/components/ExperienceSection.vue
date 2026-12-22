<script setup lang="ts">
import { content } from '@/i18n'

import RichText from './RichText.vue'
import SectionLayout from './SectionLayout.vue'

const c = content
</script>

<template>
  <SectionLayout id="experience" :title="c.experience.title" decor="c">
    <ul class="detail-grid">
      <li v-for="item in c.experience.items" :key="item.t" class="detail-grid__item">
        <h3>{{ item.t }}</h3>
        <p><RichText :text="item.b" /></p>
      </li>
    </ul>
  </SectionLayout>
</template>
