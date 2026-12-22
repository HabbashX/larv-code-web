import { createApp } from 'vue'

import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import '@fontsource/ibm-plex-sans-arabic/700.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/jetbrains-mono/700.css'

import { reveal } from '@/directives/reveal'
import App from '@/App.vue'
import '@/assets/main.css'

createApp(App, { page: 'privacy' }).directive('reveal', reveal).mount('#app')
