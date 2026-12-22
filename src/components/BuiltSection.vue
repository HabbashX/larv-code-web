<script setup lang="ts">
import { computed } from 'vue'

import { content, lang } from '@/i18n'

import RichText from './RichText.vue'
import SectionLayout from './SectionLayout.vue'

const c = content
const sep = computed(() => (lang.value === 'ar' ? '، ' : ', '))
</script>

<template>
  <SectionLayout id="built" :title="c.built.title" :sub="c.built.sub" decor="c">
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
    <article id="agent" class="doc-block doc-block--agent">
      <div class="agent-bot" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0;0 -0.35;0 0"
              keyTimes="0;0.5;1"
              dur="1.8s"
              repeatCount="indefinite"
            />
            <path
              fill="#9D7BFF"
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z"
            />
            <rect fill="#0E0D14" x="6" y="8.102" width="1.488" height="2.847">
              <animate
                attributeName="height"
                values="2.847;2.847;0.2;2.847;2.847"
                keyTimes="0;0.8;0.86;0.92;1"
                dur="3s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="y"
                values="8.102;8.102;9.425;8.102;8.102"
                keyTimes="0;0.8;0.86;0.92;1"
                dur="3s"
                repeatCount="indefinite"
              />
            </rect>
            <rect fill="#9D7BFF" x="6" y="9.525" width="1.488" height="0">
              <animate
                attributeName="height"
                values="0;0;2.847;0;0"
                keyTimes="0;0.8;0.86;0.92;1"
                dur="3s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="y"
                values="9.525;9.525;8.102;9.525;9.525"
                keyTimes="0;0.8;0.86;0.92;1"
                dur="3s"
                repeatCount="indefinite"
              />
            </rect>
            <rect fill="#0E0D14" x="16.51" y="8.102" width="1.49" height="2.847">
              <animate
                attributeName="height"
                values="2.847;2.847;0.2;2.847;2.847"
                keyTimes="0;0.8;0.86;0.92;1"
                dur="3s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="y"
                values="8.102;8.102;9.425;8.102;8.102"
                keyTimes="0;0.8;0.86;0.92;1"
                dur="3s"
                repeatCount="indefinite"
              />
            </rect>
            <rect fill="#9D7BFF" x="16.51" y="9.525" width="1.49" height="0">
              <animate
                attributeName="height"
                values="0;0;2.847;0;0"
                keyTimes="0;0.8;0.86;0.92;1"
                dur="3s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="y"
                values="9.525;9.525;8.102;9.525;9.525"
                keyTimes="0;0.8;0.86;0.92;1"
                dur="3s"
                repeatCount="indefinite"
              />
            </rect>
          </g>
        </svg>
      </div>

      <div class="agent-body">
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
      </div>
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
