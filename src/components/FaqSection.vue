<script setup lang="ts">
import { ref } from 'vue'

import { FAQ } from '@/content/site'

import Icon from './Icon.vue'
import RichText from './RichText.vue'

const open = ref<number | null>(0)

function toggle(i: number): void {
  open.value = open.value === i ? null : i
}
</script>

<template>
  <section class="sec faq" id="faq">
    <div class="wrap">
      <header class="sec__head sec__head--tight">
        <p class="sec__label mono">
          <span>{{ FAQ.num }}</span>
          {{ FAQ.label }}
        </p>
        <div class="sec__intro">
          <h2 class="h2">{{ FAQ.title }}</h2>
        </div>
      </header>

      <div class="faq__list">
        <div v-for="(item, i) in FAQ.items" :key="i" class="faq__item" :class="{ 'is-open': open === i }">
          <h3>
            <button
              type="button"
              class="faq__q"
              :id="`faq-q-${i}`"
              :aria-expanded="open === i"
              :aria-controls="`faq-a-${i}`"
              @click="toggle(i)"
            >
              <span class="faq__idx mono">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="faq__label">{{ item.q }}</span>
              <span class="faq__icon" aria-hidden="true">
                <Icon name="chevron-down" :size="17" />
              </span>
            </button>
          </h3>
          <div class="faq__a" :id="`faq-a-${i}`" role="region" :aria-labelledby="`faq-q-${i}`">
            <div class="faq__a-inner">
              <RichText :text="item.a" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
