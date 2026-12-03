<script setup lang="ts">
import catalog from '../data/service-catalog.json'

const props = withDefaults(defineProps<{ lang?: 'en' | 'fr' }>(), { lang: 'en' })

const LABELS_EN: Record<string, string> = {
  'Médias': 'Media',
  'Téléchargements': 'Downloads',
  'Photos & fichiers': 'Photos & files',
  'Réseau & DNS': 'Network & DNS',
  'Sécurité & accès': 'Security & access',
  'Supervision': 'Monitoring',
  'Domotique': 'Home automation',
  'Développement': 'Development',
  'Bases de données': 'Databases',
  'Infrastructure': 'Infrastructure',
  'Productivité & jeux': 'Productivity & games',
}

const groups = catalog.categories.map((category) => ({
  category,
  label: props.lang === 'fr' ? category : LABELS_EN[category] ?? category,
  apps: catalog.apps.filter((app) => app.category === category).map((app) => app.name),
}))
</script>

<template>
  <div class="pve-catalog">
    <div v-for="group in groups" :key="group.category" class="pve-card">
      <h3>{{ group.label }}</h3>
      <ul>
        <li v-for="app in group.apps" :key="app">{{ app }}</li>
      </ul>
    </div>
  </div>
</template>
