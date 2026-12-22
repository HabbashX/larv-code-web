<script setup lang="ts">
import { content } from '@/i18n'

import Icon from './Icon.vue'
import type { IconName } from './icons'
import RichText from './RichText.vue'
import SectionHead from './SectionHead.vue'

const c = content
</script>

<template>
  <section class="sec" id="features">
    <div class="wrap">
      <SectionHead
        :num="c.features.num"
        :label="c.features.label"
        :title="c.features.title"
        :sub="c.features.sub"
      />

      <div class="card-grid">
        <article v-for="card in c.features.cards" :key="card.title" class="card reveal" v-reveal>
          <span class="card__icon">
            <Icon :name="card.icon as IconName" :size="22" />
          </span>
          <h3 class="card__title">{{ card.title }}</h3>
          <p class="card__body"><RichText :text="card.body" /></p>
        </article>
      </div>
    </div>
  </section>
</template>
