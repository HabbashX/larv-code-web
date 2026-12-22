<script setup lang="ts">
import { content } from '@/i18n'

import SectionLayout from './SectionLayout.vue'

const c = content
</script>

<template>
  <SectionLayout id="performance" :title="c.performance.title" :sub="c.performance.sub" decor="b">
    <ul class="principle-list">
      <li v-for="item in c.performance.principles" :key="item.t" class="principle">
        <h3>{{ item.t }}</h3>
        <p>{{ item.b }}</p>
      </li>
    </ul>

    <dl class="facts-strip">
      <div v-for="spec in c.performance.specs" :key="spec.k" class="facts-strip__cell">
        <dt>{{ spec.k }}</dt>
        <dd>{{ spec.v }}</dd>
      </div>
    </dl>
  </SectionLayout>
</template>
