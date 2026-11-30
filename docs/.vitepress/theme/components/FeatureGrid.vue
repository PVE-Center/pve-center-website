<script setup lang="ts">
const props = withDefaults(defineProps<{ lang?: 'en' | 'fr' }>(), { lang: 'en' })
const fr = props.lang === 'fr'

const icons = {
  pulse: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',
  grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  up: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l4-4 4 4M12 8v8"/>',
  lock: '<path d="M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4"/>',
}

const features = [
  {
    icon: icons.pulse,
    en: ['What needs attention, first', 'The home page sums up incidents, failing SMART disks, almost-full pools, pending updates and requests — with one-click actions.'],
    fr: ['Ce qui compte, en premier', 'L’accueil résume incidents, disques SMART en alerte, pools presque pleins, mises à jour et demandes en attente, avec l’action en un clic.'],
  },
  {
    icon: icons.box,
    en: ['A full sheet for every guest', 'CPU, memory, network and disk history, snapshots you can create and roll back, vzdump/PBS backups, tasks and the Proxmox console.'],
    fr: ['Une fiche complète par invité', 'Historique CPU, mémoire, réseau et disque, snapshots à créer ou restaurer, sauvegardes vzdump/PBS, tâches et console Proxmox.'],
  },
  {
    icon: icons.grid,
    en: ['80+ apps ready to monitor', 'Pick Jellyfin, Immich, AdGuard, Home Assistant or PostgreSQL, type its address: the probe is configured. Link it to its LXC/VM to restart it from its card.'],
    fr: ['80+ applis prêtes à surveiller', 'Choisissez Jellyfin, Immich, AdGuard, Home Assistant ou PostgreSQL, tapez son adresse : la sonde est prête. Liez-la à son LXC/VM pour la redémarrer depuis sa carte.'],
  },
  {
    icon: icons.bell,
    en: ['Alerts that don’t spam', 'Debounce, cooldown and mute windows, incident timeline, and notifications to Discord, Telegram, ntfy/Gotify webhooks and iPhone push.'],
    fr: ['Des alertes qui ne spamment pas', 'Anti-rebond, délai de répit et sourdine, historique des incidents, notifications Discord, Telegram, webhooks ntfy/Gotify et push iPhone.'],
  },
  {
    icon: icons.up,
    en: ['One update center', 'Proxmox nodes, LXC and VM packages, Docker Compose stacks and PVE Center itself, checked and updated from the same place.'],
    fr: ['Un seul centre de mises à jour', 'Nœuds Proxmox, paquets des LXC et VM, stacks Docker Compose et PVE Center lui-même, vérifiés et mis à jour au même endroit.'],
  },
  {
    icon: icons.lock,
    en: ['Private by design', 'Tailscale SSO, hashed API tokens with roles (admin, operator, viewer), PIN login, and a restricted Proxmox token. Nothing leaves your network.'],
    fr: ['Privé par conception', 'SSO Tailscale, jetons d’API hachés avec rôles (admin, opérateur, lecteur), connexion par PIN et jeton Proxmox restreint. Rien ne quitte votre réseau.'],
  },
]
</script>

<template>
  <div class="pve-feature-grid">
    <article v-for="(f, i) in features" :key="i" class="pve-feature">
      <span class="pve-feature-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" v-html="f.icon"></svg>
      </span>
      <h3>{{ fr ? f.fr[0] : f.en[0] }}</h3>
      <p>{{ fr ? f.fr[1] : f.en[1] }}</p>
    </article>
  </div>
</template>
