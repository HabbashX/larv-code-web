<script setup lang="ts">
import { computed } from 'vue'

import { hasApkUrl, RELEASE } from '@/config/site'
import { HERO, LANGUAGES } from '@/content/site'

import BrandLogo from './BrandLogo.vue'
import Icon from './Icon.vue'

const apkHref = computed(() => (hasApkUrl() ? RELEASE.apkUrl : '#download'))
const apkAttrs = computed(() => (hasApkUrl() ? { download: '' } : {}))
</script>

<template>
  <section class="hero" id="top">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="kicker reveal" v-reveal>
          <span class="kicker__mark" aria-hidden="true"></span>
          {{ HERO.kicker }}
        </p>

        <h1 class="display hero__title reveal" v-reveal>
          <span>{{ HERO.line1 }}</span>
          <span>{{ HERO.line2 }}</span>
          <span>{{ HERO.line3 }}</span>
        </h1>

        <p class="hero__sub reveal" v-reveal>{{ HERO.sub }}</p>

        <div class="hero__cta reveal" v-reveal>
          <a class="btn btn--lime btn--lg" :href="apkHref" v-bind="apkAttrs">
            <Icon name="download" :size="17" />
            {{ HERO.ctaPrimary }}
          </a>
          <a class="btn btn--ghost btn--lg" href="#showcase">
            {{ HERO.ctaSecondary }}
            <Icon name="arrow-right" :size="16" />
          </a>
        </div>

        <p class="hero__note mono reveal" v-reveal>
          <Icon name="smartphone" :size="13" />
          Free · no account · no tracking
        </p>
      </div>

      <aside class="sheet reveal" v-reveal aria-label="Build sheet">
        <div class="sheet__head">
          <BrandLogo :size="46" />
          <div>
            <span class="micro">{{ HERO.sheetTitle }}</span>
            <strong>Larv Code {{ RELEASE.version }}</strong>
          </div>
          <span class="sheet__status">
            <span class="dot dot--lime" aria-hidden="true"></span>
            stable
          </span>
        </div>

        <dl class="sheet__rows">
          <div v-for="row in HERO.sheet" :key="row.k" class="sheet__row">
            <dt>{{ row.k }}</dt>
            <dd>{{ row.v }}</dd>
          </div>
        </dl>

        <p class="sheet__note">
          <Icon name="image" :size="13" />
          {{ HERO.captureNote }}
        </p>
      </aside>
    </div>

    <div class="wrap">
      <div class="lang-strip">
        <span class="lang-strip__label mono">{{ HERO.stripLabel }}</span>
        <ul class="lang-strip__list">
          <li v-for="lang in LANGUAGES.tiles" :key="lang.icon">
            <img
              :src="`icons/app/${lang.icon}.svg`"
              :alt="lang.name"
              width="20"
              height="20"
              loading="eager"
              decoding="async"
            />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
