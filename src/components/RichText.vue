<script setup lang="ts">
/**
 * Renders a content string with minimal inline markup:
 *   `code`  -> <code dir="ltr"> (Latin code tokens stay LTR inside Arabic)
 *   **bold** -> <strong>
 * Content is authored in-repo; nothing user-supplied is rendered here.
 */
import { computed } from 'vue'

interface Seg {
  t: string
  kind: 'text' | 'code' | 'strong'
}

const props = defineProps<{ text: string }>()

const segs = computed<Seg[]>(() => {
  const out: Seg[] = []
  const parts = props.text.split(/(`[^`]*`|\*\*[^*]+\*\*)/g)
  for (const part of parts) {
    if (!part) continue
    if (part.startsWith('`') && part.endsWith('`') && part.length > 1) {
      out.push({ t: part.slice(1, -1), kind: 'code' })
    } else if (part.startsWith('**') && part.endsWith('**') && part.length > 3) {
      out.push({ t: part.slice(2, -2), kind: 'strong' })
    } else {
      out.push({ t: part, kind: 'text' })
    }
  }
  return out
})
</script>

<template>
  <template v-for="(s, i) in segs" :key="i">
    <code v-if="s.kind === 'code'" dir="ltr">{{ s.t }}</code>
    <strong v-else-if="s.kind === 'strong'">{{ s.t }}</strong>
    <template v-else>{{ s.t }}</template>
  </template>
</template>
