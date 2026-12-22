<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

import { CONTACT, hasApkUrl, hasSha, RELEASE } from '@/config/site'
import { content } from '@/i18n'

import CopyButton from './CopyButton.vue'
import Icon from './Icon.vue'
import RichText from './RichText.vue'
import SectionLayout from './SectionLayout.vue'

const c = content
const apkReady = computed(() => hasApkUrl())
const shaReady = computed(() => hasSha())

const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

function announce(): void {
  toast.value = c.value.install.pendingToast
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
  <SectionLayout id="install" :title="c.install.title" :sub="c.install.sub" decor="b">
    <div id="download" class="install__download">
      <div class="install__primary">
        <div class="install__cta">
          <a v-if="apkReady" class="btn btn--accent" :href="RELEASE.apkUrl" download>
            <Icon name="download" :size="17" />
            {{ c.install.cta }}
          </a>
          <button v-else type="button" class="btn btn--accent" @click="announce">
            <Icon name="download" :size="17" />
            {{ c.install.cta }}
          </button>
          <span class="install__price">{{ c.install.price }}</span>
        </div>

        <dl class="meta-list">
          <div v-for="m in c.install.meta" :key="m.label" class="meta-list__row">
            <dt>{{ m.label }}</dt>
            <dd>{{ m.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="install__side">
        <section class="install__block">
          <h3>{{ c.install.stepsTitle }}</h3>
          <ol class="steps">
            <li v-for="(step, i) in c.install.steps" :key="step.title">
              <span class="steps__n">{{ i + 1 }}.</span>
              <div>
                <strong>{{ step.title }}</strong>
                <p>{{ step.p }}</p>
              </div>
            </li>
          </ol>
        </section>

        <section class="install__block">
          <h3>{{ c.install.shaTitle }}</h3>
          <div class="sha">
            <code v-if="shaReady" dir="ltr">{{ RELEASE.apkSha256 }}</code>
            <span v-else class="sha__pending">{{ c.install.shaPending }}</span>
            <CopyButton
              v-if="shaReady"
              :value="RELEASE.apkSha256"
              :label="c.ui.copy"
              :copied-label="c.ui.copied"
            />
          </div>
        </section>
      </div>
    </div>

    <section class="install__requirements">
      <h3 class="h3">{{ c.install.requirementsTitle }}</h3>
      <dl class="rows">
        <div v-for="row in c.install.rows" :key="row.k" class="rows__row">
          <dt>{{ row.k }}</dt>
          <dd><RichText :text="row.v" /></dd>
        </div>
      </dl>
    </section>

    <div class="install__extras">
      <section class="install__block">
        <h3>{{ c.install.donateTitle }}</h3>
        <p>{{ c.install.donateText }}</p>
        <div class="wallet">
          <span class="wallet__label">{{ c.install.walletLabel }}</span>
          <code dir="ltr">{{ CONTACT.paypalWallet }}</code>
          <CopyButton :value="CONTACT.paypalWallet" :label="c.ui.copy" :copied-label="c.ui.copied" />
        </div>
      </section>

      <section class="install__block">
        <h3>{{ c.ui.communityTitle }}</h3>
        <p>{{ c.ui.communityText }}</p>
        <div class="link-row">
          <a :href="CONTACT.whatsappGroup" target="_blank" rel="noopener noreferrer">
            {{ c.ui.whatsappGroup }}
          </a>
          <a :href="CONTACT.instagram" target="_blank" rel="noopener noreferrer">
            {{ c.ui.instagram }} — {{ CONTACT.instagramHandle }}
          </a>
        </div>
      </section>
    </div>

    <p class="sec__note">{{ c.install.note }}</p>
  </SectionLayout>

  <transition name="toast">
    <div v-if="toast" class="toast" role="status">{{ toast }}</div>
  </transition>
</template>
