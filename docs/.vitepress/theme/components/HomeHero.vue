<script setup lang="ts">
import { withBase } from 'vitepress'

const props = withDefaults(defineProps<{ lang?: 'en' | 'fr' }>(), { lang: 'en' })
const fr = props.lang === 'fr'
const doc = (path: string) => withBase(fr ? `/fr${path}` : path)
</script>

<template>
  <section class="pve-hero">
    <div class="pve-hero-copy">
      <span class="pve-status-chip">
        {{ fr ? 'auto-hébergé · zéro télémétrie · MIT' : 'self-hosted · zero telemetry · MIT' }}
      </span>
      <h1>
        {{ fr ? 'Tout votre Proxmox, sur tous vos écrans.' : 'All of your Proxmox, on every screen.' }}
      </h1>
      <p class="lead">
        {{
          fr
            ? 'PVE Center surveille vos nœuds, conteneurs, VM, disques et services, vous dit ce qui demande votre attention et vous laisse agir : redémarrer, prendre un snapshot, ouvrir la console. Sur le web, l’iPhone, le Mac, l’Apple TV, Windows, Linux et Android.'
            : 'PVE Center watches your nodes, containers, VMs, disks and services, tells you what needs attention and lets you act: restart, snapshot, open the console. On the web, iPhone, Mac, Apple TV, Windows, Linux and Android.'
        }}
      </p>
      <div class="pve-actions">
        <a class="pve-btn primary" :href="doc('/guide/installation')">
          {{ fr ? 'Installer le serveur' : 'Install the server' }}
        </a>
        <a class="pve-btn" :href="withBase(fr ? '/fr/#telechargements' : '/#downloads')">
          {{ fr ? 'Télécharger les apps' : 'Download the apps' }}
        </a>
        <a class="pve-btn" :href="doc('/guide/getting-started')">
          {{ fr ? 'Démarrage' : 'Getting started' }}
        </a>
      </div>
    </div>

    <div class="pve-shot-stage">
      <div class="pve-browser">
        <div class="pve-browser-bar" aria-hidden="true">
          <span></span><span></span><span></span>
          <em>pve-panel.tailnet.ts.net</em>
        </div>
        <img
          :src="withBase('/screenshots/app-home-dark.png')"
          :alt="fr ? 'Accueil de PVE Center : incident en cours, cluster, ressources et invités' : 'PVE Center home: active incident, cluster, resources and guests'"
          width="2880"
          height="1800"
        />
      </div>
      <div class="pve-phone">
        <img
          :src="withBase('/screenshots/app-mobile-home-dark.png')"
          :alt="fr ? 'Accueil sur mobile' : 'Home on mobile'"
          width="1000"
          height="1688"
        />
      </div>
    </div>
  </section>
</template>
