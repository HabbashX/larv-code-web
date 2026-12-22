/**
 * Language state: Arabic is the default, English is the alternate.
 *
 * The choice is persisted in localStorage (`larv.lang`) and applied to
 * <html lang dir> so logical CSS and screen readers follow it.
 */
import { computed, ref } from 'vue'

import { CONTENT, type Lang, type SiteContent } from '@/content/site'

const STORAGE_KEY = 'larv.lang'

function readLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'ar'
  } catch {
    return 'ar'
  }
}

export const lang = ref<Lang>(readLang())

export function applyLang(): void {
  const el = document.documentElement
  el.lang = lang.value
  el.dir = lang.value === 'ar' ? 'rtl' : 'ltr'
}

export function setLang(next: Lang): void {
  lang.value = next
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* storage blocked — the choice still applies for this page view */
  }
  applyLang()
}

export const content = computed<SiteContent>(() => CONTENT[lang.value])
export const isRtl = computed(() => lang.value === 'ar')

/** English is rendered with the Latin face first; Arabic with the Arabic face. */
export const htmlLangClass = computed(() => `lang-${lang.value}`)
