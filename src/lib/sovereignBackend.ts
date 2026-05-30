/**
 * sovereignBackend.ts — Local-First Sovereign Stack
 *
 * PocketBase  → http://127.0.0.1:8090  (BaaS: auth, db, storage)
 * Dokploy     → http://127.0.0.1:3000  (PaaS: containers, deployments)
 *
 * Both binaries live in temp_repos/ (git-ignored).
 * Start them manually or via Tauri sidecar before using this module.
 */

// ─────────────────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────────────────

export const POCKETBASE_URL = "http://127.0.0.1:8090";
export const DOKPLOY_URL    = "http://127.0.0.1:3000";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export interface SovereignBackendConfig {
    vsaId:         string;
    localGateway?: string;
    pbToken?:      string; // PocketBase admin/user JWT
    dokployToken?: string; // Dokploy API key
}

export interface DokployService {
    id:         string;
    name:       string;
    type:       "application" | "database" | "service";
    status:     "running" | "deploying" | "stopped" | "error";
    url?:       string;
    cpu?:       string;
    ram?:       string;
    projectId?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// SovereignBackend
// ─────────────────────────────────────────────────────────────────────────────

class SovereignBackend {
    private config: SovereignBackendConfig | null = null;

    // ── Init ─────────────────────────────────────────────────────────────────

    initialize(config: SovereignBackendConfig) {
        this.config = config;
        console.log(`[PULSE] Initializing Sovereign Nexus for ${config.vsaId}`);
        console.log("[SHADOW] Cord-Cut Mode active. Local-First stack online.");
    }

    // ── PocketBase helpers ────────────────────────────────────────────────────

    private get pbBase() { return POCKETBASE_URL; }

    private pbHeaders(): HeadersInit {
        const token = this.config?.pbToken;
        return token
            ? { Authorization: token, "Content-Type": "application/json" }
            : { "Content-Type": "application/json" };
    }

    private async pb<T = any>(path: string, opts?: RequestInit): Promise<T | null> {
        try {
            const res = await fetch(`${this.pbBase}${path}`, {
                ...opts,
                headers: { ...this.pbHeaders(), ...(opts?.headers ?? {}) },
            });
            if (!res.ok) {
                console.error(`[PB] ${path} → HTTP ${res.status}`);
                return null;
            }
            return res.json() as Promise<T>;
        } catch (e) {
            console.error(`[PB] ${path} → Network error:`, e);
            return null;
        }
    }

    // ── Dokploy helpers ───────────────────────────────────────────────────────

    private get dokBase() { return DOKPLOY_URL; }

    private dokHeaders(): HeadersInit {
        const token = this.config?.dokployToken;
        return token
            ? { "x-api-key": token, "Content-Type": "application/json" }
            : { "Content-Type": "application/json" };
    }

    private async dok<T = any>(path: string, opts?: RequestInit): Promise<T | null> {
        try {
            const res = await fetch(`${this.dokBase}${path}`, {
                ...opts,
                headers: { ...this.dokHeaders(), ...(opts?.headers ?? {}) },
            });
            if (!res.ok) {
                console.error(`[DOK] ${path} → HTTP ${res.status}`);
                return null;
            }
            return res.json() as Promise<T>;
        } catch (e) {
            console.error(`[DOK] ${path} → Network error:`, e);
            return null;
        }
    }

    // ── PocketBase: Auth ──────────────────────────────────────────────────────

    /** List users from the PocketBase users collection. */
    async listUsers() {
        console.log("[PB] Fetching users from local PocketBase...");
        const data = await this.pb<{ items: any[] }>("/api/collections/users/records?perPage=50");
        return data?.items ?? [];
    }

    /** Authenticate admin against PocketBase. */
    async adminAuth(email: string, password: string) {
        console.log("[PB] Authenticating admin...");
        return this.pb("/api/admins/auth-with-password", {
            method:  "POST",
            body:    JSON.stringify({ identity: email, password }),
        });
    }

    // ── PocketBase: Collections ───────────────────────────────────────────────

    /** List all collections (= tables) in local PocketBase. */
    async listTables() {
        console.log("[PB] Listing collections from local PocketBase...");
        const data = await this.pb<{ items: any[] }>("/api/collections?perPage=200");
        return (data?.items ?? []).map((c: any) => c.name);
    }

    /** Automatically bootstrap all standard sovereign ecosystem collections in PocketBase. */
    async bootstrapSchema() {
        console.log("[PB] Bootstrapping Sovereign database schema...");
        const existing = await this.listTables();
        
        const blueprints = [
            {
                name: "ghost_workers",
                type: "base",
                schema: [
                    { name: "name", type: "text", required: true },
                    { name: "task", type: "text" },
                    { name: "progress", type: "number" },
                    { name: "status", type: "text" }
                ]
            },
            {
                name: "deployments",
                type: "base",
                schema: [
                    { name: "name", type: "text", required: true },
                    { name: "status", type: "text" },
                    { name: "version", type: "text" },
                    { name: "engine", type: "text" }
                ]
            },
            {
                name: "tasks",
                type: "base",
                schema: [
                    { name: "title", type: "text", required: true },
                    { name: "completed", type: "bool" },
                    { name: "priority", type: "text" }
                ]
            }
        ];

        const created: string[] = [];

        for (const bp of blueprints) {
            if (!existing.includes(bp.name)) {
                console.log(`[PB] Creating collection '${bp.name}'...`);
                await this.pb("/api/collections", {
                    method: "POST",
                    body: JSON.stringify(bp)
                });
                created.push(bp.name);
            }
        }

        return { success: true, created };
    }

    /** Fetch up to 100 records from a collection. */
    async getRecords(collection: string) {
        return this.pb(`/api/collections/${collection}/records?perPage=100`);
    }

    /** Create a record in a collection. */
    async createRecord(collection: string, payload: Record<string, unknown>) {
        return this.pb(`/api/collections/${collection}/records`, {
            method: "POST",
            body:   JSON.stringify(payload),
        });
    }

    // ── PocketBase: Storage ───────────────────────────────────────────────────

    /** List PocketBase "files" collection as storage buckets. */
    async listBuckets() {
        console.log("[PB] Reading local VSA buckets...");
        const data = await this.pb<{ items: any[] }>("/api/collections?perPage=200");
        return (data?.items ?? [])
            .filter((c: any) => c.type === "base")
            .map((c: any) => ({ name: c.name, id: c.id }));
    }

    // ── PocketBase: Realtime ──────────────────────────────────────────────────

    /**
     * Subscribe to PocketBase Server-Sent Events for a collection.
     * Returns an unsubscribe function.
     */
    subscribeToChanges(collection: string, callback: (payload: any) => void) {
        console.log(`[MESH] Subscribing to ${collection} via PocketBase SSE...`);
        const token = this.config?.pbToken ?? "";
        const url   = `${this.pbBase}/api/realtime`;

        const es = new EventSource(`${url}?token=${token}`);

        es.addEventListener("PB_CONNECT", (e: any) => {
            // Subscribe to the collection after connection
            const clientId = JSON.parse(e.data).clientId;
            fetch(`${url}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ clientId, subscriptions: [`${collection}/*`] }),
            });
        });

        es.addEventListener(collection, (e: any) => {
            try { callback(JSON.parse(e.data)); } catch {}
        });

        es.onerror = () => console.warn("[PB] SSE connection lost, will reconnect.");

        return { unsubscribe: () => es.close() };
    }

    // ── Dokploy: Projects & Services ─────────────────────────────────────────

    /** List all Dokploy projects. */
    async listProjects() {
        console.log("[DOK] Fetching projects from local Dokploy...");
        return this.dok<any[]>("/api/project.all");
    }

    /** List all applications across all Dokploy projects. */
    async listServices(): Promise<DokployService[]> {
        console.log("[DOK] Fetching services from local Dokploy...");
        const apps = await this.dok<any[]>("/api/application.all");
        const dbs  = await this.dok<any[]>("/api/postgres.all");

        const mapApp = (a: any): DokployService => ({
            id:        a.applicationId ?? a.id,
            name:      a.name,
            type:      "application",
            status:    a.applicationStatus === "done" ? "running" : a.applicationStatus ?? "stopped",
            url:       a.domains?.[0]?.host ? `https://${a.domains[0].host}` : undefined,
            cpu:       a.cpuLimit ? `${a.cpuLimit}%` : "—",
            ram:       a.memoryLimit ? `${a.memoryLimit}MB` : "—",
            projectId: a.projectId,
        });

        const mapDb = (d: any): DokployService => ({
            id:        d.postgresId ?? d.id,
            name:      d.name,
            type:      "database",
            status:    d.applicationStatus === "done" ? "running" : "stopped",
            cpu:       "—",
            ram:       "—",
            projectId: d.projectId,
        });

        return [
            ...(apps ?? []).map(mapApp),
            ...(dbs  ?? []).map(mapDb),
        ];
    }

    /** Deploy (re-deploy) a Dokploy application by ID. */
    async deployService(applicationId: string) {
        console.log(`[DOK] Deploying application ${applicationId}...`);
        return this.dok(`/api/application.deploy`, {
            method: "POST",
            body:   JSON.stringify({ applicationId }),
        });
    }

    /** Stop a Dokploy application. */
    async stopService(applicationId: string) {
        console.log(`[DOK] Stopping application ${applicationId}...`);
        return this.dok(`/api/application.stop`, {
            method: "POST",
            body:   JSON.stringify({ applicationId }),
        });
    }

    /** Start a Dokploy application. */
    async startService(applicationId: string) {
        console.log(`[DOK] Starting application ${applicationId}...`);
        return this.dok(`/api/application.start`, {
            method: "POST",
            body:   JSON.stringify({ applicationId }),
        });
    }

    /** Fetch deployment logs for an application. */
    async getServiceLogs(applicationId: string) {
        return this.dok<{ logs: string }>(`/api/application.readTraefikConfig?applicationId=${applicationId}`);
    }

    // ── Health ────────────────────────────────────────────────────────────────

    /** Ping both engines and return their health status. */
    async health() {
        const [pb, dok] = await Promise.allSettled([
            fetch(`${this.pbBase}/api/health`).then(r => r.ok ? "online" : "unhealthy"),
            fetch(`${this.dokBase}/api/project.all`).then(r => r.ok ? "online" : "unhealthy"),
        ]);

        return {
            pocketbase: pb.status === "fulfilled" ? pb.value : "offline",
            dokploy:    dok.status === "fulfilled" ? dok.value : "offline",
        };
    }
}

export const sovereignBackend = new SovereignBackend();
export default sovereignBackend;
