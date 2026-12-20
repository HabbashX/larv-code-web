<script setup lang="ts">
import { AGENT, EDITOR, FEATURES_HEAD, PACKAGES, TOOLCHAIN, TOOLS } from '@/content/site'

import Icon from './Icon.vue'
import RichText from './RichText.vue'
</script>

<template>
  <section class="sec" id="features">
    <div class="wrap">
      <header class="sec__head">
        <p class="sec__label mono">
          <span>{{ FEATURES_HEAD.num }}</span>
          {{ FEATURES_HEAD.label }}
        </p>
        <div class="sec__intro">
          <h2 class="h2">{{ FEATURES_HEAD.title }}</h2>
          <p class="sec__sub">{{ FEATURES_HEAD.sub }}</p>
        </div>
      </header>

      <!-- 01 · toolchains -->
      <article class="feat reveal" v-reveal>
        <div class="feat__lead">
          <span class="feat__num mono">01</span>
          <h3 class="h3">{{ TOOLCHAIN.title }}</h3>
          <p class="feat__text">{{ TOOLCHAIN.lead }}</p>
          <ul class="bullets">
            <li v-for="(p, i) in TOOLCHAIN.points" :key="i">
              <span class="bullet" aria-hidden="true"></span>
              <span class="bullet-text"><RichText :text="p" /></span>
            </li>
          </ul>
        </div>

        <div class="feat__body">
          <ol class="flow">
            <li v-for="(step, i) in TOOLCHAIN.flow" :key="i" class="flow__step">
              <span class="flow__idx mono">{{ String(i + 1).padStart(2, '0') }}</span>
              <div>
                <span class="micro">{{ step.k }}</span>
                <p>{{ step.v }}</p>
              </div>
            </li>
          </ol>
          <p class="aside-note">
            <Icon name="wifi-off" :size="14" />
            {{ TOOLCHAIN.note }}
          </p>
        </div>
      </article>

      <!-- 02 · editor -->
      <article class="feat reveal" v-reveal>
        <div class="feat__lead">
          <span class="feat__num mono">02</span>
          <h3 class="h3">{{ EDITOR.title }}</h3>
          <p class="feat__text">{{ EDITOR.lead }}</p>
        </div>

        <dl class="spec-table feat__body">
          <div v-for="s in EDITOR.specs" :key="s.k" class="spec-table__row">
            <dt class="mono">{{ s.k }}</dt>
            <dd><RichText :text="s.v" /></dd>
          </div>
        </dl>
      </article>

      <!-- 03 · tools -->
      <article class="feat reveal" v-reveal>
        <div class="feat__lead">
          <span class="feat__num mono">03</span>
          <h3 class="h3">{{ TOOLS.title }}</h3>
          <p class="feat__text">{{ TOOLS.lead }}</p>
        </div>

        <div class="tools feat__body">
          <div v-for="tool in TOOLS.items" :key="tool.name" class="tools__col">
            <div class="tools__head">
              <img :src="`icons/app/${tool.icon}.svg`" alt="" width="22" height="22" loading="lazy" />
              <h4>{{ tool.name }}</h4>
            </div>
            <ul>
              <li v-for="(p, i) in tool.points" :key="i">
                <RichText :text="p" />
              </li>
            </ul>
          </div>
        </div>
      </article>

      <!-- 04 · agent -->
      <article class="feat reveal" v-reveal>
        <div class="feat__lead">
          <span class="feat__num mono">04</span>
          <h3 class="h3">{{ AGENT.title }}</h3>
          <p class="feat__text">{{ AGENT.lead }}</p>

          <div class="providers">
            <span v-for="p in AGENT.providers" :key="p" class="chip">{{ p }}</span>
          </div>
          <p class="aside-note">
            <Icon name="key" :size="14" />
            {{ AGENT.providerNote }}
          </p>
        </div>

        <ul class="agent-list feat__body">
          <li v-for="(p, i) in AGENT.points" :key="i">
            <span class="agent-list__num mono">{{ String(i + 1).padStart(2, '0') }}</span>
            <span><RichText :text="p" /></span>
          </li>
        </ul>
      </article>

      <!-- 05 · packages -->
      <article class="feat reveal" v-reveal>
        <div class="feat__lead">
          <span class="feat__num mono">05</span>
          <h3 class="h3">{{ PACKAGES.title }}</h3>
          <p class="feat__text">{{ PACKAGES.lead }}</p>
        </div>

        <div class="feat__body">
          <ul class="bullets">
            <li v-for="(p, i) in PACKAGES.points" :key="i">
              <span class="bullet" aria-hidden="true"></span>
              <span class="bullet-text">{{ p }}</span>
            </li>
          </ul>
          <div class="chips">
            <span v-for="t in PACKAGES.tools" :key="t" class="chip mono">{{ t }}</span>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
