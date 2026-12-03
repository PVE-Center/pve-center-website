import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import AppCatalog from './components/AppCatalog.vue'
import DownloadHub from './components/DownloadHub.vue'
import EcosystemGrid from './components/EcosystemGrid.vue'
import FeatureGrid from './components/FeatureGrid.vue'
import HomeHero from './components/HomeHero.vue'
import ScreenshotGallery from './components/ScreenshotGallery.vue'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans/600.css'
import '@fontsource/ibm-plex-sans/700.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('AppCatalog', AppCatalog)
    app.component('DownloadHub', DownloadHub)
    app.component('EcosystemGrid', EcosystemGrid)
    app.component('FeatureGrid', FeatureGrid)
    app.component('HomeHero', HomeHero)
    app.component('ScreenshotGallery', ScreenshotGallery)
  },
} satisfies Theme
