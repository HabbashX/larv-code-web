<script setup lang="ts">
import { CONTACT } from '@/config/site'
import { FOOTER, NAV } from '@/content/site'

import BrandLogo from './BrandLogo.vue'
import Icon from './Icon.vue'

defineProps<{ root: string }>()
</script>

<template>
  <footer class="ftr">
    <div class="wrap">
      <div class="ftr__statement">
        <p>{{ FOOTER.manifesto }}</p>
        <BrandLogo :size="34" />
      </div>

      <div class="ftr__grid">
        <div class="ftr__brand">
          <div class="brand brand--static">
            <BrandLogo :size="24" />
            <span class="brand__name">Larv Code</span>
          </div>
          <p class="ftr__tag">{{ FOOTER.tagline }}</p>
          <span class="pill">
            <Icon name="shield" :size="12" />
            {{ FOOTER.noTrack }}
          </span>
        </div>

        <div class="ftr__col">
          <h4>{{ FOOTER.colProduct }}</h4>
          <a v-for="item in NAV" :key="item.href" :href="`${root}${item.href}`">{{ item.label }}</a>
          <a :href="`${root}#download`">Download</a>
        </div>

        <div class="ftr__col">
          <h4>{{ FOOTER.colLegal }}</h4>
          <a :href="`${root}privacy/`">{{ FOOTER.privacy }}</a>
          <a :href="`${root}terms/`">{{ FOOTER.terms }}</a>
          <a :href="`${root}update.json`" target="_blank" rel="noopener">update.json</a>
        </div>

        <div class="ftr__col">
          <h4>{{ FOOTER.colContact }}</h4>
          <a :href="CONTACT.whatsappLink" target="_blank" rel="noopener noreferrer">
            <Icon name="message-circle" :size="14" />
            <span>{{ CONTACT.whatsappDisplay }}</span>
          </a>
          <a :href="`mailto:${CONTACT.email}`">
            <Icon name="mail" :size="14" />
            <span>{{ CONTACT.email }}</span>
          </a>
          <a :href="CONTACT.github" target="_blank" rel="noopener noreferrer">
            <Icon name="github" :size="14" />
            <span>github.com/HabbashX</span>
          </a>
          <a :href="CONTACT.whatsappGroup" target="_blank" rel="noopener noreferrer">
            <Icon name="users" :size="14" />
            <span>WhatsApp community group</span>
          </a>
          <a :href="CONTACT.instagram" target="_blank" rel="noopener noreferrer">
            <Icon name="instagram" :size="14" />
            <span>Instagram · {{ CONTACT.instagramHandle }}</span>
          </a>
          <span class="ftr__author">{{ CONTACT.author }}</span>
        </div>
      </div>

      <div class="ftr__bottom">
        <span>{{ FOOTER.copyright }}</span>
        <span class="ftr__built">
          <span class="dot dot--lime" aria-hidden="true"></span>
          {{ FOOTER.builtLine }}
        </span>
      </div>
    </div>
  </footer>
</template>
