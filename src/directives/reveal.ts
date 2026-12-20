import type { Directive } from 'vue'

/**
 * v-reveal: fades/slides an element in when it scrolls into view (once).
 * CSS handles prefers-reduced-motion; this only toggles the .visible class.
 */
export const reveal: Directive<HTMLElement> = {
  mounted(el) {
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('visible')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('visible')
            io.unobserve(el)
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    el._larvRevealIo = io
  },
  unmounted(el) {
    el._larvRevealIo?.disconnect()
    delete el._larvRevealIo
  },
}

declare global {
  interface HTMLElement {
    _larvRevealIo?: IntersectionObserver
  }
}
