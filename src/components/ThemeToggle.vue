<script setup lang="ts">
import { useTheme } from '@/theme'

import Icon from './Icon.vue'

const { theme, setTheme } = useTheme()
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
    :title="theme === 'dark' ? 'Light theme' : 'Dark theme'"
    @click="setTheme(theme === 'dark' ? 'light' : 'dark')"
  >
    <Icon :name="theme === 'dark' ? 'sun' : 'moon'" :size="17" />
  </button>
</template>
