import { ref, watch } from 'vue'

/**
 * Light/dark theme system. Dark graphite is the default identity;
 * the choice persists in localStorage and is applied pre-paint by the
 * inline script in the HTML entries.
 */
export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'larv.theme'

function readStored(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export const theme = ref<Theme>(readStored())

export function setTheme(next: Theme): void {
  theme.value = next
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* storage blocked: the toggle still works for this visit */
  }
}

watch(
  theme,
  (value) => {
    document.documentElement.dataset.theme = value
  },
  { immediate: true },
)

export function useTheme() {
  return { theme, setTheme }
}
