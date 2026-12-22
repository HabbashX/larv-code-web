<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

import Icon from './Icon.vue'

const props = defineProps<{ value: string; label?: string; copiedLabel?: string }>()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy(): Promise<void> {
  try {
    await navigator.clipboard.writeText(props.value)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = props.value
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    try {
      document.execCommand('copy')
    } catch {
      /* clipboard unavailable */
    }
    document.body.removeChild(ta)
  }
  copied.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    copied.value = false
  }, 1600)
}

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <button type="button" class="copy" :class="{ 'is-copied': copied }" aria-live="polite" @click="copy">
    <Icon :name="copied ? 'check' : 'copy'" :size="13" />
    {{ copied ? copiedLabel || 'Copied' : label || 'Copy' }}
  </button>
</template>
