<script setup lang="ts">
import { content } from '@/i18n'

import RichText from './RichText.vue'
import SectionHead from './SectionHead.vue'

const c = content
</script>

<template>
  <section class="sec" id="experience">
    <div class="wrap">
      <SectionHead :num="c.experience.num" :label="c.experience.label" :title="c.experience.title" />

      <div class="xp">
        <article v-for="(item, i) in c.experience.items" :key="item.t" class="xp__item reveal" v-reveal>
          <span class="xp__num mono">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ item.t }}</h3>
          <p><RichText :text="item.b" /></p>
        </article>
      </div>
    </div>
  </section>
</template>
