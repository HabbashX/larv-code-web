import { createApp } from 'vue'

// Self-hosted type (no external font requests): IBM Plex Sans Arabic for Arabic
// and Latin UI, plus the app's own JetBrains Mono editor face.
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import '@fontsource/ibm-plex-sans-arabic/700.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/jetbrains-mono/700.css'

import { reveal } from '@/directives/reveal'
import App from '@/App.vue'
import '@/assets/main.css'

createApp(App, { page: 'home' }).directive('reveal', reveal).mount('#app')
