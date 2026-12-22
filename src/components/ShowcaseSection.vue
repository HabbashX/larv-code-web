<script setup lang="ts">
import { content } from '@/i18n'

import Icon from './Icon.vue'
import RichText from './RichText.vue'
import SectionHead from './SectionHead.vue'

const c = content
</script>

<template>
  <section class="sec" id="showcase">
    <div class="wrap">
      <SectionHead
        :num="c.showcase.num"
        :label="c.showcase.label"
        :title="c.showcase.title"
        :sub="c.showcase.sub"
      />

      <div class="surface-grid">
        <article v-for="item in c.showcase.items" :key="item.num" class="surface reveal" v-reveal>
          <div class="surface__top">
            <span class="surface__num mono">{{ item.num }}</span>
            <span class="surface__meta mono">{{ item.meta }}</span>
          </div>
          <h3 class="surface__name">{{ item.name }}</h3>
          <p class="surface__desc"><RichText :text="item.desc" /></p>
        </article>
      </div>

      <p class="sec__note">
        <Icon name="image" :size="14" />
        {{ c.showcase.note }}
      </p>
    </div>
  </section>
</template>
