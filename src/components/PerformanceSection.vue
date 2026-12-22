<script setup lang="ts">
import { content } from '@/i18n'

import SectionHead from './SectionHead.vue'

const c = content
</script>

<template>
  <section class="sec" id="performance">
    <div class="wrap">
      <SectionHead
        :num="c.performance.num"
        :label="c.performance.label"
        :title="c.performance.title"
        :sub="c.performance.sub"
      />

      <div class="perf">
        <aside class="perf__aside">
          <p class="perf__mark mono">PHILOSOPHY</p>
          <p class="perf__claim">
            {{ c.performance.claim }}
            <span>{{ c.performance.claimSub }}</span>
          </p>
        </aside>

        <ol class="principles">
          <li v-for="(p, i) in c.performance.principles" :key="p.t" class="principle reveal" v-reveal>
            <span class="principle__num mono">{{ String(i + 1).padStart(2, '0') }}</span>
            <div>
              <h3>{{ p.t }}</h3>
              <p>{{ p.b }}</p>
            </div>
          </li>
        </ol>
      </div>

      <dl class="figures">
        <div v-for="s in c.performance.specs" :key="s.k" class="figures__cell">
          <dt class="mono">{{ s.k }}</dt>
          <dd>{{ s.v }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
