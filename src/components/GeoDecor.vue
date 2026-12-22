<script setup lang="ts">
/**
 * Decorative geometry layer: flat brand-colour circles plus outlined marks
 * (cube, triangle, code brackets, ring, plus, rotated square) from the Larv
 * Code visual language. Purely presentational — hidden from assistive tech,
 * never intercepts pointer events, and sits behind the content (z-index 0).
 */
withDefaults(
  defineProps<{
    variant?: 'hero' | 'a' | 'b' | 'c' | 'legal' | 'footer'
  }>(),
  { variant: 'a' },
)
</script>

<template>
  <div class="geo" :class="`geo--${variant}`" aria-hidden="true">
    <span class="geo__circle geo__circle--1"></span>
    <span class="geo__circle geo__circle--2"></span>
    <span class="geo__circle geo__circle--3"></span>
    <span class="geo__circle geo__circle--4"></span>

    <svg class="geo__shape geo__shape--cube" viewBox="0 0 100 100">
      <g fill="none" stroke="#4FE0C8" stroke-width="8" stroke-linejoin="round" stroke-linecap="round">
        <path d="M50 6L88 28V72L50 94L12 72V28Z" />
        <path d="M12 28L50 50L88 28M50 50V94" />
      </g>
    </svg>

    <svg class="geo__shape geo__shape--triangle" viewBox="0 0 100 100">
      <path
        d="M50 10L90 80H10Z"
        fill="none"
        stroke="#FFB020"
        stroke-width="8"
        stroke-linejoin="round"
        stroke-linecap="round"
      />
    </svg>

    <svg class="geo__shape geo__shape--code" viewBox="0 0 100 100">
      <path
        d="M30 25L6 50L30 75M60 14L40 86M70 25L94 50L70 75"
        fill="none"
        stroke="#9D7BFF"
        stroke-width="8"
        stroke-linejoin="round"
        stroke-linecap="round"
      />
    </svg>

    <svg class="geo__shape geo__shape--ring" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="38" fill="none" stroke="#FF5FAA" stroke-width="8" />
    </svg>

    <svg class="geo__shape geo__shape--plus" viewBox="0 0 100 100">
      <path d="M50 14V86M14 50H86" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" />
    </svg>

    <svg class="geo__shape geo__shape--square" viewBox="0 0 100 100">
      <rect
        x="18"
        y="18"
        width="64"
        height="64"
        rx="8"
        transform="rotate(18 50 50)"
        fill="none"
        stroke="#FF8A45"
        stroke-width="8"
      />
    </svg>
  </div>
</template>
