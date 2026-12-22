<script setup lang="ts">
import { computed, ref } from 'vue'

import { hasApkUrl, RELEASE } from '@/config/site'
import { content } from '@/i18n'

import BrandLogo from './BrandLogo.vue'
import Icon from './Icon.vue'
import LangToggle from './LangToggle.vue'

const props = defineProps<{ root: string }>()

const c = content
const menuOpen = ref(false)

const apkHref = computed(() => (hasApkUrl() ? RELEASE.apkUrl : `${props.root}#download`))
const apkAttrs = computed(() => (hasApkUrl() ? { download: '' } : {}))

function closeMenu(): void {
  menuOpen.value = false
}
</script>

<template>
  <header class="hdr">
    <div class="wrap hdr__in">
      <a class="brand" :href="`${root}#top`" @click="closeMenu">
        <BrandLogo :size="36" />
        <span class="brand__text">
          <span class="brand__name">Larv Code</span>
          <span class="brand__ver mono">v{{ RELEASE.version }}</span>
        </span>
      </a>

      <nav class="nav" :aria-label="c.ui.mainNav">
        <a v-for="item in c.nav" :key="item.href" :href="`${root}${item.href}`">{{ item.label }}</a>
      </nav>

      <div class="hdr__actions">
        <LangToggle />
        <a class="btn btn--accent btn--sm hdr__cta" :href="apkHref" v-bind="apkAttrs">
          <Icon name="download" :size="15" />
          <span>{{ c.ui.downloadShort }}</span>
        </a>
        <button
          type="button"
          class="burger"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="c.ui.menuLabel"
          @click="menuOpen = !menuOpen"
        >
          <Icon :name="menuOpen ? 'x' : 'menu'" :size="18" />
        </button>
      </div>
    </div>

    <div id="mobile-menu" class="m-menu" :class="{ 'is-open': menuOpen }">
      <a v-for="item in c.nav" :key="item.href" :href="`${root}${item.href}`" @click="closeMenu">
        {{ item.label }}
      </a>
      <a class="btn btn--accent m-menu__cta" :href="apkHref" v-bind="apkAttrs" @click="closeMenu">
        <Icon name="download" :size="16" />
        {{ c.ui.download }}
      </a>
    </div>
  </header>
</template>
