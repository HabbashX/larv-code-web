<script setup lang="ts">
import { computed, watchEffect } from 'vue'

import SiteFooter from '@/components/SiteFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import { LEGAL } from '@/content/legal'
import { applyLang, content, lang } from '@/i18n'
import HomePage from '@/pages/HomePage.vue'
import LegalPage from '@/pages/LegalPage.vue'

const props = defineProps<{ page: 'home' | 'privacy' | 'terms' }>()

// Legal pages live one directory deep (/privacy/, /terms/), so their links to
// the home page and to each other are prefixed relative to the site root.
const root = computed(() => (props.page === 'home' ? '' : '../'))

applyLang()

function setMeta(selector: string, value: string): void {
  const el = document.querySelector(selector)
  if (el) el.setAttribute('content', value)
}

watchEffect(() => {
  const c = content.value
  let title = c.meta.title
  let description = c.meta.description

  if (props.page !== 'home') {
    const doc = LEGAL[lang.value][props.page]
    title = `${doc.title} — Larv Code`
    description = props.page === 'privacy' ? c.legal.privacyDescription : c.legal.termsDescription
  }

  document.title = title
  setMeta('meta[name="description"]', description)
  setMeta('meta[property="og:title"]', title)
  setMeta('meta[property="og:description"]', description)
})
</script>

<template>
  <a class="skip" href="#main">{{ content.ui.skip }}</a>
  <SiteHeader :root="root" />
  <main id="main">
    <HomePage v-if="page === 'home'" />
    <LegalPage v-else :doc="page" />
  </main>
  <SiteFooter :root="root" />
</template>
