<script setup lang="ts">
import { content } from '@/i18n'

import Icon from './Icon.vue'
import RichText from './RichText.vue'
import SectionHead from './SectionHead.vue'

const c = content
</script>

<template>
  <section class="sec" id="built">
    <div class="wrap">
      <SectionHead
        :num="c.built.num"
        :label="c.built.label"
        :title="c.built.title"
        :sub="c.built.sub"
      />

      <!-- toolchains -->
      <article class="panel panel--split reveal" v-reveal>
        <div class="panel__lead">
          <h3 class="h3">{{ c.built.toolchain.title }}</h3>
          <p class="lead">{{ c.built.toolchain.lead }}</p>
          <ul class="bullets">
            <li v-for="(p, i) in c.built.toolchain.points" :key="i">
              <span class="bullet" aria-hidden="true"></span>
              <span><RichText :text="p" /></span>
            </li>
          </ul>
        </div>

        <div class="panel__body">
          <ol class="flow">
            <li v-for="(step, i) in c.built.toolchain.flow" :key="i" class="flow__step">
              <span class="flow__idx mono">{{ String(i + 1).padStart(2, '0') }}</span>
              <div>
                <strong>{{ step.k }}</strong>
                <p>{{ step.v }}</p>
              </div>
            </li>
          </ol>
          <p class="aside-note">
            <Icon name="wifi-off" :size="15" />
            {{ c.built.toolchain.note }}
          </p>
        </div>
      </article>

      <!-- editor -->
      <article class="panel panel--split reveal" v-reveal>
        <div class="panel__lead">
          <h3 class="h3">{{ c.built.editor.title }}</h3>
          <p class="lead">{{ c.built.editor.lead }}</p>
        </div>
        <dl class="spec-table panel__body">
          <div v-for="s in c.built.editor.specs" :key="s.k" class="spec-table__row">
            <dt class="mono">{{ s.k }}</dt>
            <dd><RichText :text="s.v" /></dd>
          </div>
        </dl>
      </article>

      <!-- tools -->
      <div class="panel panel--plain reveal" v-reveal>
        <div class="panel__lead">
          <h3 class="h3">{{ c.built.tools.title }}</h3>
          <p class="lead">{{ c.built.tools.lead }}</p>
        </div>
        <div class="tools">
          <div v-for="tool in c.built.tools.items" :key="tool.name" class="tools__col">
            <div class="tools__head">
              <img :src="`icons/app/${tool.icon}.svg`" alt="" width="24" height="24" loading="lazy" />
              <h4>{{ tool.name }}</h4>
            </div>
            <ul>
              <li v-for="(p, i) in tool.points" :key="i"><RichText :text="p" /></li>
            </ul>
          </div>
        </div>
      </div>

      <!-- agent -->
      <article class="panel panel--agent reveal" id="agent" v-reveal>
        <div class="agent__art" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="184" height="184" class="agent-robot">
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
                <animate attributeName="height" values="2.847;2.847;0.2;2.847;2.847" keyTimes="0;0.8;0.86;0.92;1" dur="3s" repeatCount="indefinite" />
                <animate attributeName="y" values="8.102;8.102;9.425;8.102;8.102" keyTimes="0;0.8;0.86;0.92;1" dur="3s" repeatCount="indefinite" />
              </rect>
              <rect fill="#9D7BFF" x="6" y="9.525" width="1.488" height="0">
                <animate attributeName="height" values="0;0;2.847;0;0" keyTimes="0;0.8;0.86;0.92;1" dur="3s" repeatCount="indefinite" />
                <animate attributeName="y" values="9.525;9.525;8.102;9.525;9.525" keyTimes="0;0.8;0.86;0.92;1" dur="3s" repeatCount="indefinite" />
              </rect>
              <rect fill="#0E0D14" x="16.51" y="8.102" width="1.49" height="2.847">
                <animate attributeName="height" values="2.847;2.847;0.2;2.847;2.847" keyTimes="0;0.8;0.86;0.92;1" dur="3s" repeatCount="indefinite" />
                <animate attributeName="y" values="8.102;8.102;9.425;8.102;8.102" keyTimes="0;0.8;0.86;0.92;1" dur="3s" repeatCount="indefinite" />
              </rect>
              <rect fill="#9D7BFF" x="16.51" y="9.525" width="1.49" height="0">
                <animate attributeName="height" values="0;0;2.847;0;0" keyTimes="0;0.8;0.86;0.92;1" dur="3s" repeatCount="indefinite" />
                <animate attributeName="y" values="9.525;9.525;8.102;9.525;9.525" keyTimes="0;0.8;0.86;0.92;1" dur="3s" repeatCount="indefinite" />
              </rect>
            </g>
          </svg>
        </div>

        <div class="agent__content">
          <h3 class="h3">{{ c.built.agent.title }}</h3>
          <p class="lead">{{ c.built.agent.lead }}</p>

          <ul class="agent-list">
            <li v-for="(p, i) in c.built.agent.points" :key="i">
              <span class="agent-list__num mono">{{ String(i + 1).padStart(2, '0') }}</span>
              <span><RichText :text="p" /></span>
            </li>
          </ul>

          <div class="providers">
            <span v-for="p in c.built.agent.providers" :key="p" class="chip mono">{{ p }}</span>
          </div>
          <p class="aside-note">
            <Icon name="key" :size="15" />
            {{ c.built.agent.providerNote }}
          </p>
        </div>
      </article>

      <!-- packages -->
      <article class="panel panel--split reveal" v-reveal>
        <div class="panel__lead">
          <h3 class="h3">{{ c.built.packages.title }}</h3>
          <p class="lead">{{ c.built.packages.lead }}</p>
        </div>
        <div class="panel__body">
          <ul class="bullets">
            <li v-for="(p, i) in c.built.packages.points" :key="i">
              <span class="bullet" aria-hidden="true"></span>
              <span>{{ p }}</span>
            </li>
          </ul>
          <div class="chips">
            <span v-for="t in c.built.packages.tools" :key="t" class="chip mono">{{ t }}</span>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
