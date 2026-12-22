<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

import { CONTACT, hasApkUrl, hasSha, RELEASE } from '@/config/site'
import { content } from '@/i18n'

import BrandLogo from './BrandLogo.vue'
import CopyButton from './CopyButton.vue'
import Icon from './Icon.vue'
import SectionHead from './SectionHead.vue'

const c = content
const apkReady = computed(() => hasApkUrl())
const shaReady = computed(() => hasSha())

const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

function announce(): void {
  toast.value = c.value.download.pendingToast
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 4200)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <section class="sec dl" id="download">
    <div class="wrap">
      <SectionHead :num="c.download.num" :label="c.download.label" :title="c.download.title" :sub="c.download.sub" />

      <div class="dl__top">
        <div class="dl__main">
          <div class="dl__cta">
            <a v-if="apkReady" class="btn btn--accent btn--lg" :href="RELEASE.apkUrl" download>
              <Icon name="download" :size="18" />
              {{ c.download.cta }}
            </a>
            <button v-else type="button" class="btn btn--accent btn--lg" @click="announce">
              <Icon name="download" :size="18" />
              {{ c.download.cta }}
            </button>
            <span class="dl__price mono">{{ c.download.price }}</span>
          </div>

          <dl class="dl__meta">
            <div v-for="m in c.download.meta" :key="m.label" class="dl__meta-row">
              <dt class="mono">{{ m.label }}</dt>
              <dd>{{ m.value }}</dd>
            </div>
          </dl>
        </div>

        <div class="dl__side">
          <div class="dl__block">
            <h3 class="micro">{{ c.download.stepsTitle }}</h3>
            <ol class="steps">
              <li v-for="(s, i) in c.download.steps" :key="s.title">
                <span class="steps__n mono">{{ String(i + 1).padStart(2, '0') }}</span>
                <div>
                  <strong>{{ s.title }}</strong>
                  <p>{{ s.p }}</p>
                </div>
              </li>
            </ol>
          </div>

          <div class="dl__block">
            <h3 class="micro">{{ c.download.shaTitle }}</h3>
            <div class="sha">
              <code v-if="shaReady" dir="ltr">{{ RELEASE.apkSha256 }}</code>
              <span v-else class="sha__pending">{{ c.download.shaPending }}</span>
              <CopyButton v-if="shaReady" :value="RELEASE.apkSha256" :label="c.ui.copy" :copied-label="c.ui.copied" />
            </div>
          </div>

          <div class="dl__block">
            <h3 class="micro">{{ c.download.donateTitle }}</h3>
            <p class="dl__donate">{{ c.download.donateText }}</p>
            <div class="wallet">
              <BrandLogo :size="22" />
              <span class="wallet__label mono">{{ c.download.walletLabel }}</span>
              <code dir="ltr">{{ CONTACT.paypalWallet }}</code>
              <CopyButton :value="CONTACT.paypalWallet" :label="c.ui.copy" :copied-label="c.ui.copied" />
            </div>
          </div>

          <div class="dl__block">
            <h3 class="micro">{{ c.ui.communityTitle }}</h3>
            <p class="dl__donate">{{ c.ui.communityText }}</p>
            <div class="dl__links">
              <a :href="CONTACT.whatsappGroup" target="_blank" rel="noopener noreferrer">
                <Icon name="users" :size="15" />
                {{ c.ui.whatsappGroup }}
              </a>
              <a :href="CONTACT.instagram" target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" :size="15" />
                {{ c.ui.instagram }} · {{ CONTACT.instagramHandle }}
              </a>
            </div>
          </div>

          <p class="aside-note">
            <Icon name="info" :size="14" />
            {{ c.download.note }}
          </p>
        </div>
      </div>
    </div>

    <transition name="toast">
      <div v-if="toast" class="toast" role="status">{{ toast }}</div>
    </transition>
  </section>
</template>
