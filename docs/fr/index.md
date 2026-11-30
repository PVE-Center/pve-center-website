---
layout: home
title: PVE Center
titleTemplate: Cockpit Proxmox VE & homelab
---

<div class="pve-home">

<HomeHero lang="fr" />

<section class="pve-section">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Ce que fait PVE Center</span>
    <h2 class="pve-section-title">Tout votre homelab, au même endroit</h2>
    <p class="pve-section-subtitle">
      Un serveur dans un conteneur Proxmox parle à Proxmox VE, à vos disques et à vos applis. Chaque écran (web, téléphone, ordinateur, TV) affiche la même image en direct.
    </p>
  </div>
  <FeatureGrid lang="fr" />
</section>

<section class="pve-section">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Captures d’écran</span>
    <h2 class="pve-section-title">Sobre, lisible, rapide</h2>
    <p class="pve-section-subtitle">
      Des surfaces opaques, des bordures fines et de la couleur seulement quand elle a un sens : vert quand tout va bien, orange à surveiller, rouge à corriger. Capturé depuis le Mode Démo intégré.
    </p>
  </div>
  <ScreenshotGallery lang="fr" />
</section>

<section class="pve-section">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Catalogue de services</span>
    <h2 class="pve-section-title">Plus de 80 applis prêtes à surveiller</h2>
    <p class="pve-section-subtitle">
      Choisissez une appli, tapez son adresse : sonde, port et icône sont réglés. Liez-la au LXC ou à la VM qui l’héberge pour la redémarrer ou ouvrir sa console depuis sa carte. Pour le reste : HTTP, TCP, ping, métriques JSON ou webhooks de heartbeat.
    </p>
  </div>
  <AppCatalog lang="fr" />
</section>

<section id="telechargements" class="pve-section">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Téléchargements</span>
    <h2 class="pve-section-title">Sur tous vos écrans</h2>
    <p class="pve-section-subtitle">
      Installez le serveur sur Proxmox VE ou Docker, puis connectez-vous depuis un navigateur, un iPhone, un iPad, un Mac, une Apple TV, Windows, Linux ou Android.
    </p>
  </div>
  <DownloadHub lang="fr" />
</section>

<section class="pve-section">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Démarrage rapide</span>
    <h2 class="pve-section-title">Opérationnel en une minute</h2>
    <p class="pve-section-subtitle">
      Sur l’hôte Proxmox, l’installateur crée un conteneur Debian non privilégié, un jeton d’API Proxmox restreint, Docker et Tailscale Serve.
    </p>
  </div>
  <div class="pve-card pve-quickstart">

```bash
git clone https://github.com/PVE-Center/pve-panel.git
cd pve-panel
sudo ./install.sh
```

  <a href="./guide/installation">Lire le guide d’installation →</a>
  </div>
</section>

<section class="pve-section" style="margin-bottom: 64px;">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Open source</span>
    <h2 class="pve-section-title">Quatre dépôts sous licence MIT</h2>
    <p class="pve-section-subtitle">
      Le serveur reste léger pendant que les apps Apple, ordinateur et Android évoluent chacune de leur côté.
    </p>
  </div>
  <EcosystemGrid lang="fr" />
</section>

</div>
