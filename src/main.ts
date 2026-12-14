import { createApp } from 'vue'
import '@fontsource-variable/instrument-sans'
import '@fontsource-variable/jetbrains-mono'
import './style.scss'
import App from './App.vue'
import { startActiveSectionTracking } from '@/utilities/activeSection'
import { startSmoothScrolling } from '@/utilities/motion'

createApp(App).mount('#app')
startSmoothScrolling()
startActiveSectionTracking()
