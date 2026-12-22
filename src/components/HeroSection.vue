<script setup lang="ts">
import { computed } from 'vue'

import { hasApkUrl, RELEASE } from '@/config/site'
import { content } from '@/i18n'

import BrandLogo from './BrandLogo.vue'
import Icon from './Icon.vue'

const c = content

const apkHref = computed(() => (hasApkUrl() ? RELEASE.apkUrl : '#download'))
const apkAttrs = computed(() => (hasApkUrl() ? { download: '' } : {}))
</script>

<template>
  <section class="hero" id="top">
    <div class="hero__decor" aria-hidden="true">
      <span class="blob blob--a"></span>
      <span class="blob blob--b"></span>
      <span class="blob blob--c"></span>
      <span class="blob blob--d"></span>

      <svg class="fl fl--1" viewBox="0 0 100 100" width="64" height="64">
        <g fill="none" stroke="#4FE0C8" stroke-width="8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M50 6L88 28V72L50 94L12 72V28Z" />
          <path d="M12 28L50 50L88 28M50 50V94" />
        </g>
      </svg>
      <svg class="fl fl--2" viewBox="0 0 100 100" width="36" height="36">
        <path d="M50 10L90 80H10Z" fill="none" stroke="#FFB020" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" />
      </svg>
      <svg class="fl fl--3" viewBox="0 0 100 100" width="50" height="50">
        <path
          d="M30 25L6 50L30 75M60 14L40 86M70 25L94 50L70 75"
          fill="none"
          stroke="#9D7BFF"
          stroke-width="8"
          stroke-linejoin="round"
          stroke-linecap="round"
        />
      </svg>
      <svg class="fl fl--4" viewBox="0 0 100 100" width="30" height="30">
        <circle cx="50" cy="50" r="38" fill="none" stroke="#FF5FAA" stroke-width="8" />
      </svg>
      <svg class="fl fl--5" viewBox="0 0 100 100" width="24" height="24">
        <path d="M50 14V86M14 50H86" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" />
      </svg>
      <svg class="fl fl--6" viewBox="0 0 100 100" width="32" height="32">
        <rect
          x="18"
          y="18"
          width="64"
          height="64"
          rx="8"
          transform="rotate(18 50 50)"
          fill="none"
          stroke="#FF8A45"
          stroke-width="8"
        />
      </svg>
    </div>

    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="kicker reveal" v-reveal>
          <span class="kicker__mark" aria-hidden="true"></span>
          {{ c.hero.kicker }}
        </p>

        <BrandLogo class="hero__logo reveal" :size="132" v-reveal />

        <h1 class="hero__title reveal" v-reveal>{{ c.hero.title }}</h1>

        <p class="hero__sub reveal" v-reveal>{{ c.hero.sub }}</p>

        <div class="hero__cta reveal" v-reveal>
          <a class="btn btn--accent btn--lg" :href="apkHref" v-bind="apkAttrs">
            <Icon name="download" :size="18" />
            {{ c.hero.ctaPrimary }}
          </a>
          <a class="btn btn--ghost btn--lg" href="#features">
            {{ c.hero.ctaSecondary }}
            <Icon name="arrow-right" :size="16" class="icon--rtl" />
          </a>
        </div>

        <p class="hero__note mono reveal" v-reveal>
          <Icon name="smartphone" :size="14" />
          {{ c.hero.note }} · {{ c.hero.buildLine }}
        </p>
      </div>

      <div class="terminal reveal" dir="ltr" v-reveal>
        <div class="terminal__bar">
          <span class="terminal__dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="terminal__title">{{ c.hero.terminalTitle }}</span>
        </div>
        <div class="terminal__body">
          <div v-for="(line, i) in c.hero.terminal" :key="i" class="terminal__line" :class="`is-${line.tone}`">
            {{ line.text }}
          </div>
        </div>
      </div>
    </div>

    <div class="wrap">
      <div class="lang-strip">
        <span class="lang-strip__label mono">{{ c.hero.stripLabel }}</span>
        <ul class="lang-strip__list">
          <li v-for="lang in c.languages.tiles" :key="lang.icon">
            <img
              :src="`icons/app/${lang.icon}.svg`"
              :alt="lang.name"
              width="22"
              height="22"
              loading="eager"
              decoding="async"
            />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
