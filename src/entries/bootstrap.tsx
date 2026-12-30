import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted type only (no external font requests): Inter for Latin UI,
// IBM Plex Sans Arabic for Arabic, and the app's own JetBrains Mono editor face.
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/500.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import '@fontsource/ibm-plex-sans-arabic/700.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/jetbrains-mono/700.css'
import '@/assets/main.css'

import { App, type PageKind } from '@/App'
import { LanguageProvider } from '@/lib/i18n'

export function mount(page: PageKind): void {
  const container = document.getElementById('app')
  if (!container) throw new Error('Missing #app root element')

  createRoot(container).render(
    <StrictMode>
      <LanguageProvider>
        <App page={page} />
      </LanguageProvider>
    </StrictMode>,
  )
}
