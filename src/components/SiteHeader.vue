<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import { hasApkUrl, RELEASE } from '@/config/site'
import { content } from '@/i18n'

import BrandLogo from './BrandLogo.vue'
import Icon from './Icon.vue'
import LangToggle from './LangToggle.vue'

const props = defineProps<{ root: string }>()

const c = content
const menuOpen = ref(false)

const apkHref = computed(() => (hasApkUrl() ? RELEASE.apkUrl : `${props.root}#install`))
const apkAttrs = computed(() => (hasApkUrl() ? { download: '' } : {}))

const headerEl = ref<HTMLElement | null>(null)
const burgerEl = ref<HTMLButtonElement | null>(null)

function closeMenu(restoreFocus = false): void {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (restoreFocus) burgerEl.value?.focus()
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && menuOpen.value) closeMenu(true)
}

function onPointerDown(event: PointerEvent): void {
  if (!menuOpen.value) return
  const target = event.target as Node | null
  if (target && headerEl.value && !headerEl.value.contains(target)) closeMenu()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onPointerDown)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onPointerDown)
})
</script>

<template>
  <header ref="headerEl" class="hdr">
    <div class="wrap hdr__in">
      <a class="brand" :href="`${root}#top`" @click="closeMenu()">
        <BrandLogo :size="32" />
        <span class="brand__text">
          <span class="brand__name">Larv Code</span>
          <span class="brand__ver">v{{ RELEASE.version }}</span>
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
          ref="burgerEl"
          type="button"
          class="burger"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? c.ui.closeMenuLabel : c.ui.menuLabel"
          @click="menuOpen = !menuOpen"
        >
          <Icon :name="menuOpen ? 'x' : 'menu'" :size="19" />
        </button>
      </div>
    </div>

    <nav v-if="menuOpen" id="mobile-menu" class="m-menu" :aria-label="c.ui.mainNav">
      <a v-for="item in c.nav" :key="item.href" :href="`${root}${item.href}`" @click="closeMenu()">
        {{ item.label }}
      </a>
      <a class="btn btn--accent m-menu__cta" :href="apkHref" v-bind="apkAttrs" @click="closeMenu()">
        <Icon name="download" :size="16" />
        {{ c.ui.download }}
      </a>
    </nav>
  </header>
</template>
