<script setup lang="ts">
import { computed } from 'vue'

import { CONTACT, RELEASE } from '@/config/site'
import { content } from '@/i18n'

import BrandLogo from './BrandLogo.vue'
import Icon from './Icon.vue'

defineProps<{ root: string }>()

const c = content
const year = computed(() => new Date().getFullYear())
</script>

<template>
  <footer class="ftr">
    <div class="wrap">
      <div class="ftr__statement">
        <p>{{ c.footer.manifesto }}</p>
        <BrandLogo :size="38" />
      </div>

      <div class="ftr__grid">
        <div class="ftr__brand">
          <div class="brand brand--static">
            <BrandLogo :size="30" />
            <span class="brand__text">
              <span class="brand__name">Larv Code</span>
              <span class="brand__ver mono">v{{ RELEASE.version }}</span>
            </span>
          </div>
          <p class="ftr__tag">{{ c.footer.tagline }}</p>
          <span class="pill">
            <Icon name="shield" :size="13" />
            {{ c.footer.noTrack }}
          </span>
        </div>

        <div class="ftr__col">
          <h4>{{ c.footer.colProduct }}</h4>
          <a v-for="item in c.nav" :key="item.href" :href="`${root}${item.href}`">{{ item.label }}</a>
          <a :href="`${root}#download`">{{ c.ui.download }}</a>
        </div>

        <div class="ftr__col">
          <h4>{{ c.footer.colLegal }}</h4>
          <a :href="`${root}privacy/`">{{ c.footer.privacy }}</a>
          <a :href="`${root}terms/`">{{ c.footer.terms }}</a>
          <a :href="`${root}update.json`" target="_blank" rel="noopener">update.json</a>
        </div>

        <div class="ftr__col">
          <h4>{{ c.footer.colContact }}</h4>
          <a :href="CONTACT.whatsappLink" target="_blank" rel="noopener noreferrer">
            <Icon name="message-circle" :size="15" />
            <span dir="ltr">{{ CONTACT.whatsappDisplay }}</span>
          </a>
          <a :href="`mailto:${CONTACT.email}`">
            <Icon name="mail" :size="15" />
            <span>{{ CONTACT.email }}</span>
          </a>
          <a :href="CONTACT.github" target="_blank" rel="noopener noreferrer">
            <Icon name="github" :size="15" />
            <span>github.com/HabbashX</span>
          </a>
          <a :href="CONTACT.whatsappGroup" target="_blank" rel="noopener noreferrer">
            <Icon name="users" :size="15" />
            <span>{{ c.ui.whatsappGroup }}</span>
          </a>
          <a :href="CONTACT.instagram" target="_blank" rel="noopener noreferrer">
            <Icon name="instagram" :size="15" />
            <span>{{ c.ui.instagram }} · {{ CONTACT.instagramHandle }}</span>
          </a>
          <span class="ftr__author"><span dir="ltr">{{ CONTACT.author }}</span> · {{ c.footer.university }}</span>
        </div>
      </div>

      <div class="ftr__bottom">
        <span><span dir="ltr">© {{ year }} {{ CONTACT.author }}.</span> {{ c.footer.copyright.replace(/^©\s*\d{4}\s*/, '') }}</span>
        <span class="ftr__built">
          <span class="dot dot--accent" aria-hidden="true"></span>
          {{ c.footer.builtLine }}
        </span>
      </div>
    </div>
  </footer>
</template>
