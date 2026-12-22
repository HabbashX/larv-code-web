<script setup lang="ts">
import { computed } from 'vue'

import { useDownloads } from '@/composables/useDownloads'
import { hasApkUrl, RELEASE } from '@/config/site'
import { content } from '@/i18n'

import BrandLogo from './BrandLogo.vue'
import GeoDecor from './GeoDecor.vue'
import Icon from './Icon.vue'

const c = content
const downloads = useDownloads()

const apkHref = computed(() => (hasApkUrl() ? RELEASE.apkUrl : '#install'))
const apkAttrs = computed(() => (hasApkUrl() ? { download: '' } : {}))

/** All-time APK downloads from GitHub Releases, shown only once known. */
const heroFacts = computed(() => {
  const facts = [...c.value.hero.facts]
  if (downloads.value !== null) {
    facts.unshift({
      k: c.value.ui.downloads,
      v: downloads.value.toLocaleString('en-US'),
    })
  }
  return facts
})
</script>

<template>
  <section class="hero" id="top">
    <GeoDecor variant="hero" />
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <BrandLogo class="hero__logo" :size="132" />
        <h1 class="hero__title">{{ c.hero.title }}</h1>
        <p class="hero__sub">{{ c.hero.sub }}</p>

        <div class="hero__actions">
          <a class="btn btn--accent" :href="apkHref" v-bind="apkAttrs">
            <Icon name="download" :size="17" />
            {{ c.hero.ctaPrimary }}
          </a>
          <a class="link" href="#features">{{ c.hero.ctaSecondary }}</a>
        </div>

        <dl class="hero__facts">
          <div v-for="fact in heroFacts" :key="fact.k" class="hero__fact">
            <dt>{{ fact.k }}</dt>
            <dd>{{ fact.v }}</dd>
          </div>
        </dl>
      </div>

      <div class="terminal" dir="ltr">
        <div class="terminal__bar">{{ c.hero.terminalTitle }}</div>
        <div class="terminal__body">
          <div
            v-for="(line, i) in c.hero.terminal"
            :key="i"
            class="terminal__line"
            :class="`is-${line.tone}`"
          >
            {{ line.text }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
