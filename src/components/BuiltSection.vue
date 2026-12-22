<script setup lang="ts">
import { computed } from 'vue'

import { content, lang } from '@/i18n'

import RichText from './RichText.vue'
import SectionLayout from './SectionLayout.vue'

const c = content
const sep = computed(() => (lang.value === 'ar' ? '، ' : ', '))
</script>

<template>
  <SectionLayout id="built" :title="c.built.title" :sub="c.built.sub">
    <!-- toolchains -->
    <article class="doc-block">
      <h3 class="h3">{{ c.built.toolchain.title }}</h3>
      <p class="lead">{{ c.built.toolchain.lead }}</p>

      <ol class="flow">
        <li v-for="(step, i) in c.built.toolchain.flow" :key="step.k" class="flow__step">
          <span class="flow__idx">{{ i + 1 }}.</span>
          <div>
            <strong>{{ step.k }}</strong>
            <p>{{ step.v }}</p>
          </div>
        </li>
      </ol>

      <ul class="bullets">
        <li v-for="(point, i) in c.built.toolchain.points" :key="i">
          <RichText :text="point" />
        </li>
      </ul>
      <p class="sec__note">{{ c.built.toolchain.note }}</p>
    </article>

    <!-- editor -->
    <article class="doc-block doc-block--split">
      <div class="doc-block__lead">
        <h3 class="h3">{{ c.built.editor.title }}</h3>
        <p class="lead">{{ c.built.editor.lead }}</p>
      </div>
      <dl class="spec-table">
        <div v-for="spec in c.built.editor.specs" :key="spec.k" class="spec-table__row">
          <dt>{{ spec.k }}</dt>
          <dd><RichText :text="spec.v" /></dd>
        </div>
      </dl>
    </article>

    <!-- tools -->
    <article class="doc-block">
      <h3 class="h3">{{ c.built.tools.title }}</h3>
      <p class="lead">{{ c.built.tools.lead }}</p>
      <div class="tool-columns">
        <section v-for="tool in c.built.tools.items" :key="tool.name" class="tool-columns__col">
          <h4>{{ tool.name }}</h4>
          <ul class="bullets bullets--compact">
            <li v-for="(point, i) in tool.points" :key="i">
              <RichText :text="point" />
            </li>
          </ul>
        </section>
      </div>
    </article>

    <!-- agent -->
    <article id="agent" class="doc-block">
      <h3 class="h3">{{ c.built.agent.title }}</h3>
      <p class="lead">{{ c.built.agent.lead }}</p>
      <ul class="bullets">
        <li v-for="(point, i) in c.built.agent.points" :key="i">
          <RichText :text="point" />
        </li>
      </ul>
      <p class="meta-line">
        <span class="meta-line__label">{{ c.built.agent.providersLabel }}:</span>
        <span>{{ c.built.agent.providers.join(sep) }}</span>
      </p>
      <p class="sec__note">{{ c.built.agent.providerNote }}</p>
    </article>

    <!-- packages -->
    <article class="doc-block">
      <h3 class="h3">{{ c.built.packages.title }}</h3>
      <p class="lead">{{ c.built.packages.lead }}</p>
      <ul class="bullets">
        <li v-for="(point, i) in c.built.packages.points" :key="i">
          <RichText :text="point" />
        </li>
      </ul>
      <p class="meta-line">
        <span class="meta-line__label">{{ c.built.packages.toolsLabel }}:</span>
        <span class="mono">{{ c.built.packages.tools.join(sep) }}</span>
      </p>
    </article>
  </SectionLayout>
</template>
