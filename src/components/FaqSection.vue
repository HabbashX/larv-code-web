<script setup lang="ts">
import { ref } from 'vue'

import { content } from '@/i18n'

import Icon from './Icon.vue'
import RichText from './RichText.vue'
import SectionLayout from './SectionLayout.vue'

const c = content
const open = ref<number | null>(0)

function toggle(i: number): void {
  open.value = open.value === i ? null : i
}
</script>

<template>
  <SectionLayout id="faq" :title="c.faq.title" decor="a">
    <div class="faq">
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
            <span class="faq__label">{{ item.q }}</span>
            <span class="faq__icon" aria-hidden="true">
              <Icon name="chevron-down" :size="18" />
            </span>
          </button>
        </h3>
        <div :id="`faq-a-${i}`" class="faq__a" role="region" :aria-labelledby="`faq-q-${i}`">
          <div class="faq__a-inner">
            <RichText :text="item.a" />
          </div>
        </div>
      </div>
    </div>
  </SectionLayout>
</template>
