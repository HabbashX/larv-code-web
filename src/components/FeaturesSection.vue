<script setup lang="ts">
import { content } from '@/i18n'

import RichText from './RichText.vue'
import SectionLayout from './SectionLayout.vue'

const c = content
</script>

<template>
  <SectionLayout id="features" :title="c.features.title" :sub="c.features.sub" decor="a">
    <dl class="spec-list">
      <div v-for="item in c.features.items" :key="item.title" class="spec-list__row">
        <dt>{{ item.title }}</dt>
        <dd><RichText :text="item.body" /></dd>
      </div>
    </dl>
  </SectionLayout>
</template>
