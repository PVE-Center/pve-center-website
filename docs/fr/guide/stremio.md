# Stremio Tout-en-Un (Web + Serveur)

Déployez **Stremio Web**, **Stremio Streaming Server** et **Jellyfin-FFmpeg (avec accélération matérielle VAAPI)** dans un conteneur LXC Proxmox VE dédié ou sur un hôte Docker autonome, derrière **Zoraxy** ou **Nginx Proxy Manager (NPM)** en HTTPS.

## Architecture

Avec l'image `tsaridas/stremio-docker:latest`, l'interface Web et le moteur de streaming partagent un Nginx interne unique sur le port `8080`.

> [!IMPORTANT] Mot de passe & lecture vidéo HLS
> Lorsque `USERNAME` et `PASSWORD` sont renseignés, le conteneur applique une authentification `auth_basic` sélective : l'interface Web et les routes d'administration sont protégées, tandis que les sondes nécessaires au lecteur (`/manifest.json`, `/localStorage.json`, `/{infoHash}/-1`) restent fonctionnelles.
> N'ajoutez **pas** une seconde Basic Auth globale côté Zoraxy ou NPM, au risque de bloquer les sondes HLS du navigateur (`401`).

---

## 1. Installation automatisée en LXC Proxmox VE

Exécutez directement depuis le Shell de votre hôte Proxmox VE (`>_ Shell`) :

```bash
curl -fsSL https://raw.githubusercontent.com/PVE-Center/pve-panel/main/scripts/install-stremio.sh | bash
```

Le script :
1. Crée un conteneur LXC Debian 12 non-privilégié (`nesting=1,keyctl=1`, 2 vCPU, 2 Go RAM, 16 Go disque).
2. Détecte `/dev/dri/renderD*` et configure le passthrough GPU **VAAPI** Intel/AMD (avec remapping automatique `renderD129` -> `renderD128` sur noyaux Linux récents si besoin).
3. Génère un mot de passe Basic Auth aléatoire de 24 caractères (si laissé vide) et démarre `/opt/stremio/docker-compose.yml`.
4. Vérifie que `/settings` répond bien en HTTP 200 JSON.

### Déploiement Docker autonome

Les modèles sont fournis dans [`stacks/stremio/`](https://github.com/PVE-Center/pve-panel/tree/main/stacks/stremio) :

```bash
mkdir -p /opt/stremio && cd /opt/stremio
curl -fsSLO https://raw.githubusercontent.com/PVE-Center/pve-panel/main/stacks/stremio/docker-compose.yml
curl -fsSL https://raw.githubusercontent.com/PVE-Center/pve-panel/main/stacks/stremio/.env.example -o .env
chmod 600 .env
# Éditez .env : renseignez SERVER_URL=https://stremio.example.com/ et un PASSWORD fort
docker compose up -d
```

---

## 2. Configuration Reverse Proxy HTTPS

### Zoraxy

1. Créez une règle Proxy pointant `stremio.example.com` -> `http://<IP_LXC>:8080`.
2. Activez **HTTPS** (ACME Let's Encrypt) et **WebSockets Support**.
3. Laissez la Basic Auth Zoraxy **désactivée** (celle du conteneur protège déjà l'accès).

### Nginx Proxy Manager (NPM)

1. **Details** : Domain `stremio.example.com`, Scheme `http`, Forward `<IP_LXC>:8080`, **Websockets Support ON**.
2. **SSL** : Certificat Let's Encrypt, **Force SSL**, **HTTP/2 Support**.
3. Onglet **Advanced** :
   ```nginx
   proxy_buffering off;
   proxy_request_buffering off;
   proxy_read_timeout 3600s;
   client_max_body_size 0;
   ```

Définissez `SERVER_URL=https://stremio.example.com/` dans `/opt/stremio/.env` puis relancez `docker compose up -d` pour éviter tout blocage navigateur *Mixed Content*.

---

## 3. Intégration dans PVE Command Center

1. **Widget télémétrie temps réel** : dans **Assistant Setup → Médias**, saisissez l'URL interne (`http://<IP_LXC>:8080`) ainsi que votre identifiant/mot de passe Basic Auth, puis cliquez sur **Tester**.
2. **Carte Services** : ajoutez une carte dans `Médias & Streaming` avec l'icône `stremio`, le widget `stremio` et votre URL publique HTTPS (`https://stremio.example.com`).
3. **Mises à jour en 1 clic** : ajoutez la cible dans `config/config.yaml` sous `updates.docker_targets` :

```yaml
updates:
  docker_targets:
    - id: "stremio"
      name: "Stremio Web & Server"
      scope: "lxc"
      vmid: 120
      compose_dir: "/opt/stremio"
```
