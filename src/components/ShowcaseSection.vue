<script setup lang="ts">
import { content } from '@/i18n'

import RichText from './RichText.vue'
import SectionLayout from './SectionLayout.vue'

const c = content
</script>

<template>
  <SectionLayout id="showcase" :title="c.showcase.title" :sub="c.showcase.sub" decor="b">
    <ol class="surface-list">
      <li v-for="item in c.showcase.items" :key="item.name" class="surface">
        <div class="surface__head">
          <h3 class="h3">{{ item.name }}</h3>
          <span class="surface__meta">{{ item.meta }}</span>
        </div>
        <p class="surface__desc"><RichText :text="item.desc" /></p>
      </li>
    </ol>
    <p class="sec__note">{{ c.showcase.note }}</p>
  </SectionLayout>
</template>
