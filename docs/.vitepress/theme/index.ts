import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import AppCatalog from './components/AppCatalog.vue'
import DownloadHub from './components/DownloadHub.vue'
import EcosystemGrid from './components/EcosystemGrid.vue'
import FeatureGrid from './components/FeatureGrid.vue'
import HomeHero from './components/HomeHero.vue'
import ScreenshotGallery from './components/ScreenshotGallery.vue'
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
