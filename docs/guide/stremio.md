# Stremio All-in-One (Web + Server)

Deploy **Stremio Web**, **Stremio Streaming Server**, and **Jellyfin-FFmpeg (with VAAPI hardware acceleration)** in a dedicated Proxmox VE LXC container or standalone Docker host, behind **Zoraxy** or **Nginx Proxy Manager (NPM)** over HTTPS.

## Architecture Overview

Using `tsaridas/stremio-docker:latest`, both the Web UI and streaming engine run behind an internal Nginx proxy on port `8080`.

> [!IMPORTANT] Password Protection & HLS Streaming
> When enabling `USERNAME` and `PASSWORD`, the container configures Nginx `auth_basic` selectively: UI and control routes require authentication, while media manifest/segment routes required by browser HLS/Lavf probes remain functional.
> Do **not** wrap the entire virtual host in a second global Basic Auth layer inside Zoraxy or NPM, or browser playback probes (`/manifest.json`, `/{infoHash}/-1`) may fail with `401`.

---

## 1. Automated Proxmox VE LXC Install

Run on your Proxmox VE host (`>_ Shell`):

```bash
curl -fsSL https://raw.githubusercontent.com/PVE-Center/pve-panel/main/scripts/install-stremio.sh | bash
```

The installer:
1. Creates an unprivileged Debian 12 LXC container (`nesting=1,keyctl=1`, 2 vCPU, 2 GiB RAM, 16 GiB disk).
2. Detects `/dev/dri/renderD*` and configures Intel/AMD **VAAPI** GPU passthrough (automatically remapping `renderD129` -> `renderD128` on newer Linux kernels when needed).
3. Generates a random 24-character Basic Auth password (unless supplied) and starts `/opt/stremio/docker-compose.yml`.
4. Verifies HTTP 200 JSON health on `/settings`.

### Non-Interactive / Standalone Docker

Clone or copy [`stacks/stremio/`](https://github.com/PVE-Center/pve-panel/tree/main/stacks/stremio):

```bash
mkdir -p /opt/stremio && cd /opt/stremio
curl -fsSLO https://raw.githubusercontent.com/PVE-Center/pve-panel/main/stacks/stremio/docker-compose.yml
curl -fsSL https://raw.githubusercontent.com/PVE-Center/pve-panel/main/stacks/stremio/.env.example -o .env
chmod 600 .env
# Edit .env: set SERVER_URL=https://stremio.example.com/ and a strong PASSWORD
docker compose up -d
```

---

## 2. Reverse Proxy HTTPS Setup

### Zoraxy

1. Create a Proxy Rule forwarding `stremio.example.com` -> `http://<LXC_IP>:8080`.
2. Enable **HTTPS** (Let's Encrypt ACME) and **WebSockets Support**.
3. Leave Zoraxy's own HTTP Basic Auth **disabled** (handled by the container).

### Nginx Proxy Manager (NPM)

1. **Details**: Domain `stremio.example.com`, Scheme `http`, Forward Hostname/IP `<LXC_IP>`, Port `8080`, **Websockets Support ON**.
2. **SSL**: Request Let's Encrypt certificate, **Force SSL**, **HTTP/2 Support**.
3. **Advanced** tab:
   ```nginx
   proxy_buffering off;
   proxy_request_buffering off;
   proxy_read_timeout 3600s;
   client_max_body_size 0;
   ```

Set `SERVER_URL=https://stremio.example.com/` in `/opt/stremio/.env` and restart with `docker compose up -d` so the Web UI avoids browser Mixed Content errors.

---

## 3. PVE Command Center Integration

1. **Live Telemetry Widget**: In **Setup Wizard → Media**, enter your internal Stremio URL (`http://<LXC_IP>:8080`) plus your Basic Auth username and password, then click **Test**.
2. **Services Card**: Add or edit a service card in `Médias & Streaming` with icon `stremio`, widget `stremio`, and your HTTPS URL (`https://stremio.example.com`).
3. **One-Click Updates**: Register the container in `config/config.yaml` under `updates.docker_targets`:

```yaml
updates:
  docker_targets:
    - id: "stremio"
      name: "Stremio Web & Server"
      scope: "lxc"
      vmid: 120
      compose_dir: "/opt/stremio"
```
