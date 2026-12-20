<script setup lang="ts">
import { SHOWCASE } from '@/content/site'

import Icon from './Icon.vue'
import RichText from './RichText.vue'
</script>

<template>
  <section class="sec" id="showcase">
    <div class="wrap">
      <header class="sec__head">
        <p class="sec__label mono">
          <span>{{ SHOWCASE.num }}</span>
          {{ SHOWCASE.label }}
        </p>
        <div class="sec__intro">
          <h2 class="h2">{{ SHOWCASE.title }}</h2>
          <p class="sec__sub">{{ SHOWCASE.sub }}</p>
        </div>
      </header>

      <ol class="index">
        <li v-for="item in SHOWCASE.items" :key="item.num" class="index__row reveal" v-reveal>
          <span class="index__num mono">{{ item.num }}</span>
          <div class="index__body">
            <h3 class="index__name">{{ item.name }}</h3>
            <p class="index__desc"><RichText :text="item.desc" /></p>
          </div>
          <span class="index__meta mono">{{ item.meta }}</span>
          <span class="index__arrow" aria-hidden="true">
            <Icon name="arrow-right" :size="16" />
          </span>
        </li>
      </ol>

      <p class="sec__note mono">
        <Icon name="image" :size="13" />
        {{ SHOWCASE.note }}
      </p>
    </div>
  </section>
</template>
