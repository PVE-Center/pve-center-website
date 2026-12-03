<script setup lang="ts">
import { withBase } from 'vitepress'

const props = withDefaults(defineProps<{ lang?: 'en' | 'fr' }>(), { lang: 'en' })
const fr = props.lang === 'fr'

const shots = [
  {
    src: '/screenshots/app-guest-dark.png',
    kind: 'wide',
    en: ['Guest sheet', 'History with lifecycle markers, snapshots, backups, tasks and configuration summary.'],
    fr: ['Fiche invité', 'Historique avec repères de redémarrage, snapshots, sauvegardes, tâches et résumé de configuration.'],
  },
  {
    src: '/screenshots/app-services-catalog-dark.png',
    kind: 'wide',
    en: ['Add a service', 'More than 80 homelab apps with port, health check and icon already set.'],
    fr: ['Ajouter un service', 'Plus de 80 applis homelab avec port, sonde et icône déjà réglés.'],
  },
  {
    src: '/screenshots/app-home-light.png',
    kind: 'full',
    en: ['Light theme', 'Same layout in light mode, with a choice of accent colors.'],
    fr: ['Thème clair', 'La même interface en clair, avec plusieurs couleurs d’accent.'],
  },
  {
    src: '/screenshots/app-mobile-home-dark.png',
    kind: 'phone',
    en: ['On the phone', 'Bottom tab bar and a home page built for one hand.'],
    fr: ['Sur le téléphone', 'Barre d’onglets en bas et accueil pensé pour une main.'],
  },
  {
    src: '/screenshots/app-mobile-guest-dark.png',
    kind: 'phone',
    en: ['Guest on mobile', 'Restart, snapshot or open the console from anywhere.'],
    fr: ['Invité sur mobile', 'Redémarrer, prendre un snapshot ou ouvrir la console de partout.'],
  },
  {
    src: '/screenshots/app-mobile-home-light.png',
    kind: 'phone',
    en: ['Light, on mobile', 'Follows your system appearance automatically.'],
    fr: ['En clair, sur mobile', 'Suit automatiquement l’apparence du système.'],
  },
  {
    src: '/screenshots/appletv-overview.png',
    kind: 'phone',
    en: ['Apple TV', 'A living-room dashboard with live alert banners.'],
    fr: ['Apple TV', 'Un tableau de bord pour le salon avec alertes en direct.'],
  },
]
</script>

<template>
  <div class="pve-gallery">
    <figure v-for="shot in shots" :key="shot.src" :class="shot.kind">
      <img :src="withBase(shot.src)" :alt="fr ? shot.fr[0] : shot.en[0]" loading="lazy" />
      <figcaption>
        <strong>{{ fr ? shot.fr[0] : shot.en[0] }}</strong>
        {{ fr ? shot.fr[1] : shot.en[1] }}
      </figcaption>
    </figure>
  </div>
</template>
