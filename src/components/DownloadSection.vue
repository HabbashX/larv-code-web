<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

import { CONTACT, hasApkUrl, hasSha, RELEASE } from '@/config/site'
import { FINAL } from '@/content/site'

import BrandLogo from './BrandLogo.vue'
import CopyButton from './CopyButton.vue'
import Icon from './Icon.vue'

const apkReady = computed(() => hasApkUrl())
const shaReady = computed(() => hasSha())

const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

function announce(): void {
  toast.value = FINAL.pendingToast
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
  <section class="dl" id="download">
    <div class="wrap">
      <div class="dl__top">
        <div class="dl__statement">
          <p class="kicker kicker--dark">
            <span class="kicker__mark" aria-hidden="true"></span>
            {{ FINAL.num }} — {{ FINAL.label }}
          </p>
          <h2 class="display dl__title">
            <span>{{ FINAL.statement1 }}</span>
            <span>{{ FINAL.statement2 }}</span>
            <span>{{ FINAL.statement3 }}</span>
          </h2>
          <p class="dl__sub">{{ FINAL.sub }}</p>

          <div class="dl__cta">
            <a v-if="apkReady" class="btn btn--lime btn--lg" :href="RELEASE.apkUrl" download>
              <Icon name="download" :size="17" />
              {{ FINAL.cta }}
            </a>
            <button v-else type="button" class="btn btn--lime btn--lg" @click="announce">
              <Icon name="download" :size="17" />
              {{ FINAL.cta }}
            </button>
            <span class="dl__price mono">Free · no account</span>
          </div>

          <dl class="dl__meta">
            <div v-for="m in FINAL.meta" :key="m.label" class="dl__meta-row">
              <dt class="mono">{{ m.label }}</dt>
              <dd>{{ m.value }}</dd>
            </div>
          </dl>
        </div>

        <div class="dl__side">
          <div class="dl__block">
            <h3 class="micro">{{ FINAL.stepsTitle }}</h3>
            <ol class="steps">
              <li v-for="(s, i) in FINAL.steps" :key="s.title">
                <span class="steps__n mono">{{ String(i + 1).padStart(2, '0') }}</span>
                <div>
                  <strong>{{ s.title }}</strong>
                  <p>{{ s.p }}</p>
                </div>
              </li>
            </ol>
          </div>

          <div class="dl__block">
            <h3 class="micro">{{ FINAL.shaTitle }}</h3>
            <div class="sha">
              <code v-if="shaReady">{{ RELEASE.apkSha256 }}</code>
              <span v-else class="sha__pending">{{ FINAL.shaPending }}</span>
              <CopyButton v-if="shaReady" :value="RELEASE.apkSha256" />
            </div>
          </div>

          <div class="dl__block">
            <h3 class="micro">{{ FINAL.donateTitle }}</h3>
            <p class="dl__donate">{{ FINAL.donateText }}</p>
            <div class="wallet">
              <BrandLogo :size="20" />
              <span class="wallet__label mono">{{ FINAL.walletLabel }}</span>
              <code>{{ CONTACT.paypalWallet }}</code>
              <CopyButton :value="CONTACT.paypalWallet" />
            </div>
          </div>

          <div class="dl__block">
            <h3 class="micro">Community</h3>
            <p class="dl__donate">Get help, share what you build, and follow releases.</p>
            <div class="dl__links">
              <a :href="CONTACT.whatsappGroup" target="_blank" rel="noopener noreferrer">
                <Icon name="users" :size="14" />
                WhatsApp group
              </a>
              <a :href="CONTACT.instagram" target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" :size="14" />
                Instagram · {{ CONTACT.instagramHandle }}
              </a>
            </div>
          </div>

          <p class="dl__note mono">
            <Icon name="info" :size="13" />
            {{ FINAL.note }}
          </p>
        </div>
      </div>
    </div>

    <transition name="toast">
      <div v-if="toast" class="toast" role="status">{{ toast }}</div>
    </transition>
  </section>
</template>
