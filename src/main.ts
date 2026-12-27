import { createApp } from 'vue'
import '@fontsource-variable/archivo/wdth.css'
import './style.scss'
import App from './App.vue'
import { parallax, reveal } from '@/directives/scrollAnimations'
import { startActiveSectionTracking } from '@/utilities/activeSection'
import { startSmoothScrolling } from '@/utilities/motion'
import { waitForWebFont } from '@/utilities/webFont'

waitForWebFont().then(() => {
  createApp(App).directive('parallax', parallax).directive('reveal', reveal).mount('#app')
  startSmoothScrolling()
  startActiveSectionTracking()
})
