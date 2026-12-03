---
layout: home
title: PVE Center
titleTemplate: Proxmox VE & homelab cockpit
---

<div class="pve-home">

<HomeHero lang="en" />

<section class="pve-section">
  <div class="pve-section-header">
    <span class="pve-eyebrow">What it does</span>
    <h2 class="pve-section-title">Everything about your homelab, in one place</h2>
    <p class="pve-section-subtitle">
      One server in a Proxmox container talks to Proxmox VE, your disks and your apps. Every screen — web, phone, desktop, TV — shows the same live picture.
    </p>
  </div>
  <FeatureGrid lang="en" />
</section>

<section class="pve-section">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Screenshots</span>
    <h2 class="pve-section-title">Calm, readable, fast</h2>
    <p class="pve-section-subtitle">
      Opaque surfaces, thin borders and color only where it means something: green when it works, orange to watch, red to fix. Captured from the built-in Demo Mode.
    </p>
  </div>
  <ScreenshotGallery lang="en" />
</section>

<section class="pve-section">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Service catalog</span>
    <h2 class="pve-section-title">80+ apps ready to monitor</h2>
    <p class="pve-section-subtitle">
      Choose an app, type its address, and the probe, port and icon are set. Link it to the LXC or VM hosting it to restart it or open its console from the service card. Anything else: HTTP, TCP, ping, JSON metrics or heartbeat webhooks.
    </p>
  </div>
  <AppCatalog lang="en" />
</section>

<section id="downloads" class="pve-section">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Downloads</span>
    <h2 class="pve-section-title">On every screen you own</h2>
    <p class="pve-section-subtitle">
      Install the server on Proxmox VE or Docker, then connect from a browser, iPhone, iPad, Mac, Apple TV, Windows, Linux or Android.
    </p>
  </div>
  <DownloadHub lang="en" />
</section>

<section class="pve-section">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Quick start</span>
    <h2 class="pve-section-title">Running in a minute</h2>
    <p class="pve-section-subtitle">
      On the Proxmox host, the installer creates an unprivileged Debian container, a restricted Proxmox API token, Docker and Tailscale Serve.
    </p>
  </div>
  <div class="pve-card pve-quickstart">

```bash
git clone https://github.com/PVE-Center/pve-panel.git
cd pve-panel
sudo ./install.sh
```

  <a href="./guide/installation">Read the installation guide →</a>
  </div>
</section>

<section class="pve-section" style="margin-bottom: 64px;">
  <div class="pve-section-header">
    <span class="pve-eyebrow">Open source</span>
    <h2 class="pve-section-title">Four repositories, MIT licensed</h2>
    <p class="pve-section-subtitle">
      The server stays lean while the Apple, desktop and Android apps evolve on their own.
    </p>
  </div>
  <EcosystemGrid lang="en" />
</section>

</div>
