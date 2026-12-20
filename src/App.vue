<script setup lang="ts">
import { computed } from 'vue'

import SiteFooter from '@/components/SiteFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import HomePage from '@/pages/HomePage.vue'
import LegalPage from '@/pages/LegalPage.vue'

const props = defineProps<{ page: 'home' | 'privacy' | 'terms' }>()

// Legal pages live one directory deep (/privacy/, /terms/), so their links to
// the home page and to each other are prefixed relative to the site root.
const root = computed(() => (props.page === 'home' ? '' : '../'))
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader :root="root" />
  <main id="main">
    <HomePage v-if="page === 'home'" />
    <LegalPage v-else :doc="page" />
  </main>
  <SiteFooter :root="root" />
</template>
