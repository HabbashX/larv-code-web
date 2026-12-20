<script setup lang="ts">
import { computed, ref } from 'vue'

import { hasApkUrl, RELEASE } from '@/config/site'
import { NAV } from '@/content/site'

import BrandLogo from './BrandLogo.vue'
import Icon from './Icon.vue'
import ThemeToggle from './ThemeToggle.vue'

const props = defineProps<{ root: string }>()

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
        <BrandLogo :size="26" />
        <span class="brand__name">Larv Code</span>
        <span class="brand__ver mono">v{{ RELEASE.version }}</span>
      </a>

      <nav class="nav" aria-label="Main">
        <a v-for="item in NAV" :key="item.href" :href="`${root}${item.href}`">{{ item.label }}</a>
      </nav>

      <div class="hdr__actions">
        <ThemeToggle />
        <a class="btn btn--lime btn--sm" :href="apkHref" v-bind="apkAttrs">
          <Icon name="download" :size="14" />
          <span>Download</span>
        </a>
        <button
          type="button"
          class="burger"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          @click="menuOpen = !menuOpen"
        >
          <Icon :name="menuOpen ? 'x' : 'menu'" :size="18" />
        </button>
      </div>
    </div>

    <div id="mobile-menu" class="m-menu" :class="{ 'is-open': menuOpen }">
      <a v-for="item in NAV" :key="item.href" :href="`${root}${item.href}`" @click="closeMenu">
        {{ item.label }}
      </a>
      <a :href="`${root}#download`" @click="closeMenu">Download</a>
      <a class="btn btn--lime m-menu__cta" :href="apkHref" v-bind="apkAttrs" @click="closeMenu">
        <Icon name="download" :size="16" />
        Download APK — free
      </a>
    </div>
  </header>
</template>
