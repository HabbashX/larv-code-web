<script setup lang="ts">
import { PERFORMANCE } from '@/content/site'
</script>

<template>
  <section class="sec perf" id="performance">
    <div class="wrap">
      <header class="sec__head sec__head--tight">
        <p class="sec__label mono">
          <span>{{ PERFORMANCE.num }}</span>
          {{ PERFORMANCE.label }}
        </p>
        <div class="sec__intro">
          <h2 class="h2">{{ PERFORMANCE.title }}</h2>
          <p class="sec__sub">{{ PERFORMANCE.sub }}</p>
        </div>
      </header>

      <div class="perf__body">
        <aside class="perf__aside">
          <p class="perf__mark mono">PHILOSOPHY</p>
          <p class="perf__claim">
            Speed is not a feature you add later.
            <span>It is the shape of every decision.</span>
          </p>
        </aside>

        <ol class="principles">
          <li v-for="(p, i) in PERFORMANCE.principles" :key="p.t" class="principle reveal" v-reveal>
            <span class="principle__num mono">{{ String(i + 1).padStart(2, '0') }}</span>
            <div>
              <h3>{{ p.t }}</h3>
              <p>{{ p.b }}</p>
            </div>
          </li>
        </ol>
      </div>

      <dl class="figures">
        <div v-for="s in PERFORMANCE.specs" :key="s.k" class="figures__cell">
          <dt class="mono">{{ s.k }}</dt>
          <dd>{{ s.v }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
