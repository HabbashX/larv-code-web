import { createApp } from 'vue'

// Self-hosted type (no external font requests): IBM Plex Sans + the app's own
// JetBrains Mono editor face. Weights kept minimal on purpose.
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/600.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'

import { reveal } from '@/directives/reveal'
import App from '@/App.vue'
import '@/assets/main.css'

createApp(App, { page: 'home' }).directive('reveal', reveal).mount('#app')
