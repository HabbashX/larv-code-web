<script setup lang="ts">
import { computed } from 'vue'

import Icon from '@/components/Icon.vue'
import RichText from '@/components/RichText.vue'
import { LEGAL } from '@/content/legal'
import { content, lang } from '@/i18n'

const props = defineProps<{ doc: 'privacy' | 'terms' }>()

const c = content
const docData = computed(() => LEGAL[lang.value][props.doc])
</script>

<template>
  <div class="legal">
    <div class="wrap">
      <header class="legal__head">
        <nav class="crumbs mono" :aria-label="c.ui.breadcrumb">
          <a href="../">Larv Code</a>
          <span aria-hidden="true">/</span>
          <span>{{ docData.title }}</span>
        </nav>
        <h1 class="legal__title">{{ docData.title }}</h1>
        <div class="legal__meta">
          <span class="pill">
            <Icon name="clock" :size="13" />
            {{ c.ui.lastUpdated }} <strong>{{ docData.lastUpdated }}</strong>
          </span>
          <span class="pill">
            <Icon name="smartphone" :size="13" />
            {{ c.ui.alsoInApp }}
          </span>
        </div>
      </header>

      <div class="legal__layout">
        <nav class="legal__toc" :aria-label="c.ui.tocLabel">
          <h4 class="micro">{{ c.ui.onThisPage }}</h4>
          <a v-for="s in docData.sections" :key="s.id" :href="`#${s.id}`">{{ s.title }}</a>
        </nav>

        <article class="legal__doc">
          <p v-if="docData.intro" class="legal__intro">
            <RichText :text="docData.intro" />
          </p>

          <section v-for="s in docData.sections" :key="s.id" :id="s.id" class="legal__section">
            <h2>{{ s.title }}</h2>
            <template v-for="(block, i) in s.blocks" :key="i">
              <p v-if="block.kind === 'p'">
                <RichText :text="block.text" />
              </p>
              <ul v-else-if="block.kind === 'ul'">
                <li v-for="(item, j) in block.items" :key="j">
                  <RichText :text="item" />
                </li>
              </ul>
              <ol v-else>
                <li v-for="(item, j) in block.items" :key="j">
                  <span class="legal__ol mono">{{ j + 1 }}</span>
                  <span><RichText :text="item" /></span>
                </li>
              </ol>
            </template>
          </section>

          <p class="legal__note">{{ docData.note }}</p>

          <p class="legal__also">
            {{ c.ui.readAlso }}
            <a v-if="props.doc === 'privacy' && lang === 'ar'" href="../terms/">الشروط والأحكام</a>
            <a v-else-if="props.doc === 'privacy'" href="../terms/">Terms &amp; Conditions</a>
            <a v-else-if="lang === 'ar'" href="../privacy/">سياسة الخصوصية</a>
            <a v-else href="../privacy/">Privacy Policy</a>
          </p>
        </article>
      </div>
    </div>
  </div>
</template>
