# Local Setup Guide — Aether Core Sovereign Stack

> **No cloud accounts required.** Everything runs on your machine.

## Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | ≥ 18 | Frontend build |
| Rust | stable | Tauri desktop shell |
| Docker | ≥ 24 | Dokploy container engine |
| Java | 25 | Floci AWS emulator (optional) |

---

## 1 — Clone & Install

```bash
git clone https://github.com/Anonymousinsaan/AETHER-CORE.git
cd AETHER-CORE
npm install
```

---

## 2 — Start Local Services

Open **three separate terminals** and run:

### Terminal A — PocketBase (BaaS)
```bash
# Download binary: https://pocketbase.io/docs/
cd temp_repos/pocketbase
./pocketbase serve --http="127.0.0.1:8090"
```
> Admin UI: http://127.0.0.1:8090/_/

### Terminal B — Dokploy (PaaS)
```bash
# Requires Docker running
cd temp_repos/dokploy
npm install && npm run dev
# Runs on http://127.0.0.1:3000
```

### Terminal C — Floci AWS Emulator (optional)
```bash
cd temp_repos/floci
./mvnw quarkus:dev
# Emulates S3, SQS, Lambda on http://127.0.0.1:4566
```

---

## 3 — Configure the Sovereign Vault

Launch Aether Core and open **Settings → Cryptographic Vault**.

| Field | Value |
|-------|-------|
| PocketBase URL | `http://127.0.0.1:8090` |
| PocketBase Token | *(admin token from PocketBase UI)* |
| GitHub Token | *(optional — for VCS features)* |
| GitHub Repo | `owner/repo` |

---

## 4 — Bootstrap Database Schema

1. Navigate to **Studio → Database Manager**
2. Click **⚡ Bootstrap Schema**

This creates the following PocketBase collections automatically:
- `ghost_workers` — background AI agent tasks
- `deployments` — tracked container deployments
- `tasks` — project task management

---

## 5 — Start the Frontend

```bash
npm run dev
# Opens at http://localhost:5173
```

Or as a Tauri desktop app:
```bash
npm run tauri dev
```

---

## 6 — Rathole Tunneling (optional)

To expose local services to a public domain:

1. Rent any VPS (even €3/mo DigitalOcean)
2. Install rathole server on it:
   ```bash
   rathole server -c server.toml
   ```
3. In Aether Core, go to **Infrastructure → Tunneling (Rathole)**
4. Enter your VPS IP and auth token, click **Bind Tunnels**

Services will be accessible at your configured subdomains.

---

## Architecture Diagram

```
┌─────────────────────────────────────────┐
│            AETHER CORE (Tauri)          │
│  ┌──────────────┐  ┌──────────────────┐ │
│  │   React UI   │  │  Tauri Sidecar   │ │
│  │  (Vite/TSX)  │  │  (Rust backend)  │ │
│  └──────┬───────┘  └────────┬─────────┘ │
└─────────┼───────────────────┼───────────┘
          │                   │
    ┌─────▼──────┐    ┌───────▼──────┐
    │ PocketBase │    │   Dokploy    │
    │  :8090     │    │   :3000      │
    │ (BaaS)     │    │ (PaaS/Containers)│
    └────────────┘    └──────────────┘
          │
    ┌─────▼──────┐    ┌──────────────┐
    │   Floci    │    │   Rathole    │
    │  :4566     │    │  (Tunnel)    │
    │ (AWS Emul) │    │              │
    └────────────┘    └──────────────┘
```
