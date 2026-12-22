<script setup lang="ts">
import { ref } from 'vue'

import { content } from '@/i18n'

import Icon from './Icon.vue'
import RichText from './RichText.vue'
import SectionHead from './SectionHead.vue'

const c = content
const open = ref<number | null>(0)

function toggle(i: number): void {
  open.value = open.value === i ? null : i
}
</script>

<template>
  <section class="sec" id="faq">
    <div class="wrap">
      <SectionHead :num="c.faq.num" :label="c.faq.label" :title="c.faq.title" />

      <div class="faq__list">
        <div v-for="(item, i) in c.faq.items" :key="i" class="faq__item" :class="{ 'is-open': open === i }">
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
                <Icon name="chevron-down" :size="18" />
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
