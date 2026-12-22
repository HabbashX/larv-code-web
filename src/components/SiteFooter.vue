<script setup lang="ts">
import { computed } from 'vue'

import { CONTACT, RELEASE } from '@/config/site'
import { content } from '@/i18n'

import BrandLogo from './BrandLogo.vue'
import GeoDecor from './GeoDecor.vue'

defineProps<{ root: string }>()

const c = content
const year = computed(() => new Date().getFullYear())
</script>

<template>
  <footer class="ftr">
    <GeoDecor variant="footer" />
    <div class="wrap">
      <div class="ftr__grid">
        <div class="ftr__brand">
          <div class="brand brand--static">
            <BrandLogo :size="28" />
            <span class="brand__text">
              <span class="brand__name">Larv Code</span>
              <span class="brand__ver">v{{ RELEASE.version }}</span>
            </span>
          </div>
          <p class="ftr__tag">{{ c.footer.tagline }}</p>
          <p class="ftr__notrack">{{ c.footer.noTrack }}</p>
        </div>

        <nav class="ftr__col" :aria-label="c.footer.colProduct">
          <h3>{{ c.footer.colProduct }}</h3>
          <a v-for="item in c.nav" :key="item.href" :href="`${root}${item.href}`">{{ item.label }}</a>
          <a :href="`${root}#download`">{{ c.ui.download }}</a>
        </nav>

        <nav class="ftr__col" :aria-label="c.footer.colLegal">
          <h3>{{ c.footer.colLegal }}</h3>
          <a :href="`${root}privacy/`">{{ c.footer.privacy }}</a>
          <a :href="`${root}terms/`">{{ c.footer.terms }}</a>
          <a :href="`${root}update.json`" target="_blank" rel="noopener">update.json</a>
        </nav>

        <div class="ftr__col">
          <h3>{{ c.footer.colContact }}</h3>
          <a :href="CONTACT.whatsappLink" target="_blank" rel="noopener noreferrer">
            <span dir="ltr">{{ CONTACT.whatsappDisplay }}</span>
          </a>
          <a :href="`mailto:${CONTACT.email}`">{{ CONTACT.email }}</a>
          <a :href="CONTACT.github" target="_blank" rel="noopener noreferrer">github.com/HabbashX</a>
          <a :href="CONTACT.whatsappGroup" target="_blank" rel="noopener noreferrer">
            {{ c.ui.whatsappGroup }}
          </a>
          <a :href="CONTACT.instagram" target="_blank" rel="noopener noreferrer">
            {{ c.ui.instagram }} — {{ CONTACT.instagramHandle }}
          </a>
          <p class="ftr__author">
            <span dir="ltr">{{ CONTACT.author }}</span> · {{ c.footer.university }}
          </p>
        </div>
      </div>

      <div class="ftr__bottom">
        <span>
          <span dir="ltr">© {{ year }} {{ CONTACT.author }}.</span>
          {{ c.footer.copyright }}
        </span>
        <span>{{ c.footer.builtLine }}</span>
      </div>
    </div>
  </footer>
</template>
