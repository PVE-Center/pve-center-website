# Clients Multi-Plateformes & Guides de Compilation

PVE Command Center propose des applications clientes dédiées pour l’écosystème Apple, les ordinateurs Windows et Linux, les appareils Android et tout navigateur Web. Tous les clients partagent l’esthétique **Liquid Glass** & **Cider Studio**, intègrent un **Mode Démo**, supportent le **pilotage multi-nœuds Proxmox VE** et se connectent indifféremment en **HTTP LAN**, via **Bonjour mDNS** ou en **HTTPS Tailscale**.

---

## Superviser un Cluster Multi-Nœuds & Failover {#multi-node-cluster}

Toutes les applications clientes (Apple SwiftUI, Desktop Tauri v2, Android Capacitor 8 et PWA Web) exploitent le contrat multi-nœuds `?node=` du serveur :

- **Vue Cluster (`*`) et par nœud** : basculez entre un nœud précis (`GET /api/pve/overview?node=<nom>`) et la vue agrégée **Cluster (`*`)** (`GET /api/pve/overview?node=*` / `all`) via les pilules de sélection affichant l’état en ligne et le CPU de chaque hôte.
- **Bannière de bascule automatique (Failover)** : lorsque le nœud principal configuré ne répond plus et que le serveur bascule automatiquement (`failover_active: true`), une bannière d’avertissement indique le nœud de secours actif.
- **Badges d’hôte & actions ciblées** : chaque ligne LXC/VM affiche le badge de son nœud hébergeur (`node`), et les commandes (`start`, `shutdown`, `reboot`, `stop`) transmettent `?node=<guest.node>` sur `POST /api/pve/{vm_type}/{vmid}/{action}` afin d’exécuter l’ordre sur le bon hyperviseur.
- **Mode Démo bi-nœuds** : le Mode Démo embarqué simule deux nœuds (`pve-node-01` et `pve-node-02`) avec filtrage et agrégation cluster.

---

## Apple Natif (`iOS / iPadOS / macOS / tvOS`) {#apple-native}

**Dépôt :** [`PVE-Center/pve-center-apple`](https://github.com/PVE-Center/pve-center-apple)

Une base de code unique **Swift 6** / **SwiftUI** (`PVECenter.xcodeproj` & `Package.swift`) ciblant :

- **iPhone & iPad (`iOS 27.0`)** : `TabView` Liquid Glass, retour haptique `.sensoryFeedback`, scanner QR `AVCaptureSession` (`pvecenter://`), cache local SwiftData, trousseau Keychain et notifications locales/APNs interactives (`Mute 1h`, `Tester`).
- **macOS (`macOS 27.0`)** : `NavigationSplitView`, menu barre (`MenuBarExtra`) affichant CPU/RAM/débits qBittorrent/flux Jellyfin & mode Tortue, raccourcis clavier (`⌘R`, `⌘L`, `⌘;`, `⌘1`–`⌘6`) et installation native dans `/Applications/PVE Center.app`.
- **Apple TV (`tvOS 27.0`)** : interface 10-foot sombre haute lisibilité (`TVGlassCardButtonStyle`), bannières d’alertes temps réel WebSocket (`activeTVBanner`) et appairage chiffré sans saisie à la télécommande. {#apple-tv}
- **Vues WidgetKit & Snapshots de Télémétrie** : `PVECenter/Views/Components/WidgetSnapshotViews.swift` fournit le modèle `TelemetryWidgetSnapshot` (`updatedAt`, `serverName`, `nodeName`, `online`, `cpuPct`, `memPct`, `runningGuests`, `totalGuests`, état des incidents), le magasin thread-safe `TelemetrySnapshotStore` (écriture JSON ISO-8601 atomique vers Caches, `UserDefaults` et App Group `group.io.ac.pvepanel.app` après `AppViewModel.refreshAll`) ainsi que la vue Liquid Glass `GlanceableNodeWidgetView` compatible iOS, macOS et tvOS.

### Commandes de compilation et déploiement Apple

```bash
git clone https://github.com/PVE-Center/pve-center-apple.git
cd pve-center-apple

# Vérifier le package Swift 6 (macOS)
swift build

# Compiler et installer /Applications/PVE Center.app (via Xcode)
./scripts/install-mac.sh

# Ou empaqueter via SwiftPM + AppIcon.icns
./scripts/build-macos-app.sh

# Lancer les simulateurs iPhone ou Apple TV
./scripts/run-iphone-sim.sh
./scripts/run-appletv-sim.sh

# Déployer sur iPhone, iPad ou Apple TV physique (USB ou Wi-Fi)
./scripts/deploy-device.sh --list
./scripts/deploy-device.sh -t <TEAM_ID> -p ios
./scripts/deploy-device.sh -t <TEAM_ID> -p tvos -d <UDID_APPLE_TV>
```

### App Store, APNs `.p8` & Sideloading

- **Compte Apple gratuit (Personal Team)** : `aps-environment` n’est **pas forcé** dans `project.pbxproj`, permettant à quiconque de compiler et installer l’application sur ses appareils personnels via Signature Automatique Xcode, AltStore, **SideStore** (renouvellement auto en Wi-Fi) ou Sideloadly.
- **Apple Developer Program (99 $/an)** : ajoutez la capability **Push Notifications** dans Xcode sur la cible `PVECenter` (`io.ac.pvepanel.app`), générez une clé APNs (`AuthKey_<KEY_ID>.p8`), copiez-la dans `./config/AuthKey.p8` sur le serveur `pve-panel` et activez `notifications.apns` dans `config/config.yaml`. Pour automatiser TestFlight / App Store Connect (`ios-appstore.yml`), validez et poussez vos 8 secrets GitHub en une commande avec `./scripts/prepare-appstore-secrets.sh --apply-gh PVE-Center/pve-center-apple`.

---

## Desktop (`Windows & Linux — Tauri v2`) {#desktop-tauri}

**Dépôt :** [`PVE-Center/pve-center-clients`](https://github.com/PVE-Center/pve-center-clients)

Le client bureau encapsule l’interface React 19 + Tailwind CSS dans une coquille Rust **Tauri v2** (`src-tauri/`, Bundle ID `io.github.pvepanel.desktop`, fenêtre `1280×820` par défaut) dotée d’une icône **System Tray** native (Afficher/Masquer & Quitter) et d’un stockage chiffré au repos pour les profils serveurs/jetons compatible IP LAN et `https://*.ts.net`.

### Prérequis

- **Node.js 22+** & `npm`
- **Rust & Cargo** (`rustup`)
- **Linux** : paquets de développement WebKitGTK & libappindicator (`libwebkit2gtk-4.1-dev`, `libayatana-appindicator3-dev`, `librsvg2-dev`, `patchelf` sous Debian/Ubuntu)
- **Windows** : outils C++ Visual Studio & WebView2 (bootstrapper embarqué)

### Commandes de compilation Desktop

```bash
git clone https://github.com/PVE-Center/pve-center-clients.git
cd pve-center-clients
npm ci

# Lancer en mode développement Tauri v2
npm run tauri:dev

# Linux : compiler les paquets .AppImage et .deb
./scripts/build-desktop.sh
# Artefacts générés dans src-tauri/target/release/bundle/
```

Sous **Windows (PowerShell)** :

```powershell
git clone https://github.com/PVE-Center/pve-center-clients.git
cd pve-center-clients
.\scripts\build-windows.ps1
# Génère les installeurs .exe (NSIS) et .msi dans src-tauri\target\release\bundle\
```

---

## Android (`Capacitor 8`) {#android-capacitor}

**Dépôt :** [`PVE-Center/pve-center-clients`](https://github.com/PVE-Center/pve-center-clients)

Le client Android empaquette la PWA React 19 avec **Capacitor 8** (`@capacitor/android ^8.6.2`, App ID `io.github.pvepanel.app`, `CapacitorHttp` activé). `AndroidManifest.xml` et `capacitor.config.ts` (`androidScheme: 'http'`, `cleartext: true`, `allowMixedContent: true`) sont préconfigurés pour supporter aussi bien les IP LAN locales (`http://192.168.x.x:8000`) que les domaines HTTPS Tailscale (`https://*.ts.net`).

### Prérequis

- **Node.js 22+** & `npm`
- **Java JDK 17+** & **Android SDK** (ou Android Studio)

### Commandes de compilation Android

```bash
git clone https://github.com/PVE-Center/pve-center-clients.git
cd pve-center-clients
npm ci

# Synchroniser les assets Web et compiler l'APK debug
./scripts/build-android.sh --debug

# Compiler l'APK release ou l'App Bundle (.aab)
./scripts/build-android.sh --release
./scripts/build-android.sh --aab

# Ou via les scripts npm directs
npm run cap:sync
npm run android:build
```

Les fichiers `.apk` et `.aab` générés se trouvent sous `android/app/build/outputs/`.

---

## Web PWA (Safari, Chrome, Edge, Firefox)

Aucune compilation séparée n’est requise : `pve-panel` sert directement la PWA React 19 sur `http://<IP_LAN>:8000` ou `https://<hostname>.<tailnet>.ts.net`.

- **Safari iPhone / iPad** : ouvrez votre URL HTTPS Tailscale → **Partager** → **Sur l’écran d’accueil** pour installer la PWA Liquid Glass en mode plein écran.
- **Chrome / Edge Desktop** : cliquez sur **Installer l’application** dans la barre d’adresse.

---

## Trousseau Natif OS, Stockage Chiffré & Mises à Jour (`secureStorage.ts`) {#encrypted-storage}

Le cœur client partagé (`pve-center-clients/src/lib/secureStorage.ts`, intégré dans `src/lib/apiClient.ts` et préchargé au démarrage via `ensureSecureStorageReady()`) protège au repos l’URL du serveur, les jetons API Bearer (`pve_...`) et les JWT de session selon une hiérarchie multi-niveaux :

- **Trousseau OS natif Desktop (`tauri-os-keychain`)** : Tauri v2 (`src-tauri/src/lib.rs` via `keyring` v3 pur Rust) stocke les identifiants dans **Windows Credential Manager**, **Linux Secret Service** (`libsecret` via D-Bus) ou le **Trousseau macOS**. Un environnement Linux headless sans démon Secret Service bascule proprement vers WebCrypto.
- **Android Keystore matériel (`android-keystore`)** : sous Android Capacitor 8, `NativeKeystorePlugin.java` génère une clé AES-GCM 256 bits non exportable dans `AndroidKeyStore` et chiffre les secrets dans `SharedPreferences` privé.
- **WebCrypto AES-256-GCM** : en contexte navigateur sécurisé (`https://`, `localhost`), les données sont chiffrées via `window.crypto.subtle` avec clé non extractible dans IndexedDB (`pve_center_secure_keystore`) et repli PBKDF2.
- **Migration transparente** : les anciennes entrées `localStorage` sont automatiquement déchiffrées et promues dans le trousseau natif actif au démarrage.
- **Repli HTTP LAN** : sur une PWA ouverte directement en `http://192.168.x.x:8000`, `secureStorage.ts` bascule sans blocage sur un format obfusqué synchrone.
- **Mises à jour Desktop signées (`tauri-plugin-updater`)** : le client Tauri vérifie `https://github.com/PVE-Center/pve-center-clients/releases/latest/download/latest.json` depuis le panneau *Connexion Serveur* (`src/lib/updater.ts`). Les mainteneurs peuvent générer les clés de signature via `./scripts/setup-updater-keys.sh`.

---

## Centre de Mises à Jour Unifié (`/api/updates/*`) {#update-center}

Tous les clients PVE Command Center (PWA Web embarquée, applications Apple SwiftUI iOS/iPadOS/macOS/tvOS, Desktop Tauri v2 et Android Capacitor 8) embarquent l’onglet **Mises à jour** piloté par `POST /api/updates/check` et `POST /api/updates/run` :

- **PVE Command Center** : compare la version du serveur avec GitHub Releases et déclenche en **dernier** l’auto-mise à jour détachée (`git pull --ff-only && docker compose up -d --build`) afin que les étapes précédentes se terminent avant le redémarrage du conteneur ; le client Desktop Tauri v2 propose en plus sa mise à jour signée dans le même écran.
- **Nœuds Proxmox VE** : interroge `/api2/json/nodes/{node}/apt/update` sur le cluster et exécute `apt-get dist-upgrade` en mode non-interactif via une clé SSH Ed25519 générée automatiquement (`config/id_ed25519_updates`).
- **Conteneurs LXC & VMs QEMU** : détecte automatiquement `apt-get`, `apk` ou `dnf` dans les LXC (`pct exec`) et VMs QEMU (via QEMU Guest Agent `/agent/exec`).
- **Piles Docker Compose** : découvre automatiquement les projets Compose actifs (`com.docker.compose.project.working_dir`) en complément de `updates.docker_targets` dans `config.yaml`, puis exécute `docker compose pull && docker compose up -d --remove-orphans`.
- **Autorisation SSH Proxmox automatique** : lors d’une nouvelle installation Proxmox via `./install.sh`, la clé `id_ed25519_updates.pub` du LXC est ajoutée automatiquement à `/root/.ssh/authorized_keys` (les installations existantes disposent d’une commande à copier en un clic depuis l’interface).

---

## Publication Automatisée des Releases sur Tags (`v*`) {#release-publishing}

Dans [`PVE-Center/pve-center-clients`](https://github.com/PVE-Center/pve-center-clients), le workflow `.github/workflows/build-clients.yml` s’exécute sur `main` ainsi que sur les tags `v*` (par exemple `v1.0.0`) :

1. **Matrice de compilation** : génère la PWA Web (`web`), les paquets Linux `.AppImage` / `.deb` et installeurs Windows `.exe` / `.msi` Tauri v2 (`desktop`), ainsi que l’APK Android Capacitor 8 (`android`).
2. **Job `release` (`if: startsWith(github.ref, 'refs/tags/v')`)** : attend `[web, desktop, android]`, rassemble tous les artefacts via `actions/download-artifact@v4` (`merge-multiple: true`), empaquette la PWA dans `pve-center-web-dist.tar.gz` et publie la GitHub Release avec notes automatiques via `softprops/action-gh-release@v2` (`generate_release_notes: true`, `permissions: { contents: write }`).
