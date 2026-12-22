<script setup lang="ts">
import { lang, setLang } from '@/i18n'

const options = [
  { id: 'ar' as const, label: 'عربي', aria: 'العربية' },
  { id: 'en' as const, label: 'EN', aria: 'English' },
]
</script>

<template>
  <div class="lang-switch" role="group" aria-label="Language / اللغة">
    <button
      v-for="option in options"
      :key="option.id"
      type="button"
      class="lang-switch__btn"
      :class="{ 'is-active': lang === option.id }"
      :aria-pressed="lang === option.id"
      :aria-label="option.aria"
      :lang="option.id"
      @click="setLang(option.id)"
    >
      {{ option.label }}
    </button>
  </div>
</template>
