<script setup lang="ts">
import { computed } from 'vue'

import { hasApkUrl, RELEASE } from '@/config/site'
import { content } from '@/i18n'

import Icon from './Icon.vue'
import RichText from './RichText.vue'
import SectionHead from './SectionHead.vue'

const c = content
const apkHref = computed(() => (hasApkUrl() ? RELEASE.apkUrl : '#download'))
const apkAttrs = computed(() => (hasApkUrl() ? { download: '' } : {}))
</script>

<template>
  <section class="sec" id="install">
    <div class="wrap">
      <SectionHead
        :num="c.install.num"
        :label="c.install.label"
        :title="c.install.title"
        :sub="c.install.sub"
      />

      <dl class="rows">
        <div v-for="row in c.install.rows" :key="row.k" class="rows__row reveal" v-reveal>
          <dt>{{ row.k }}</dt>
          <dd><RichText :text="row.v" /></dd>
        </div>
      </dl>

      <div class="install__cta">
        <a class="btn btn--accent btn--lg" :href="apkHref" v-bind="apkAttrs">
          <Icon name="download" :size="18" />
          {{ c.download.cta }}
        </a>
        <p class="aside-note">
          <Icon name="info" :size="15" />
          {{ c.install.note }}
        </p>
      </div>
    </div>
  </section>
</template>
