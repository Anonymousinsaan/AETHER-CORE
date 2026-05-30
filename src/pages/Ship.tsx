import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sovereignBackend, DokployService } from "../lib/sovereignBackend";
import { LogicBitConverter } from "../lib/storage/logicBitConverter";
import ShadowGateway, { ShadowMeshStatus } from "../lib/shadowGateway";
import SurfaceMesh, { AnalyticsPulse, SEOMetadata } from "../lib/SurfaceMesh";
import {
    Ship as ShipIcon,
    Server,
    Globe,
    Cpu,
    Activity,
    Plus,
    Play,
    Square,
    RotateCcw,
    Settings,
    Layers,
    Database,
    Search,
    Shield,
    BarChart3,
    Link,
    Clock,
    X,
    CheckCircle2,
    ExternalLink,
    Terminal,
    ChevronRight,
    Zap,
    RefreshCw,
    AlertCircle,
    Wifi,
    WifiOff,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

/** Extends DokployService with local UI metadata */
interface Service extends DokployService {
    shadowAddress?: string;
    meshStatus?: "ON_GRID" | "DISCOVERING" | "OFF_GRID";
    isMirrored?: boolean;
    seoMetadata?: SEOMetadata;
    node: string;
}

interface EngineHealth {
    pocketbase: "online" | "offline" | "unhealthy" | "checking";
    dokploy:    "online" | "offline" | "unhealthy" | "checking";
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function statusColor(s: Service["status"]) {
    switch (s) {
        case "running":   return "text-sovereign-teal";
        case "deploying": return "text-purple-400 animate-pulse";
        case "error":     return "text-red-400";
        default:          return "text-slate-500";
    }
}

function healthDot(h: EngineHealth[keyof EngineHealth]) {
    if (h === "online")    return "bg-sovereign-teal animate-pulse";
    if (h === "checking")  return "bg-yellow-400 animate-pulse";
    if (h === "unhealthy") return "bg-orange-400";
    return "bg-red-500";
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export function Ship() {
    const [services, setServices]               = useState<Service[]>([]);
    const [isLoading, setIsLoading]             = useState(true);
    const [filter, setFilter]                   = useState("");
    const [typeFilter, setTypeFilter]           = useState<"All" | "Apps" | "Databases" | "Services">("All");
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [isLaunchOpen, setIsLaunchOpen]       = useState(false);
    const [launchStep, setLaunchStep]           = useState(1);
    const [newService, setNewService]           = useState({ name: "", type: "App" as any, node: "node-primary", mirror: true });
    const [activeAnalytics, setActiveAnalytics] = useState<AnalyticsPulse | null>(null);
    const [engineHealth, setEngineHealth]       = useState<EngineHealth>({ pocketbase: "checking", dokploy: "checking" });
    const [error, setError]                     = useState<string | null>(null);
    const [actionLoading, setActionLoading]     = useState<string | null>(null);
    const [logs, setLogs]                       = useState<string[]>([]);

    // ── Fetch services from Dokploy ──────────────────────────────────────────

    const discoverFleet = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            // Health check first
            const health = await sovereignBackend.health();
            setEngineHealth({
                pocketbase: health.pocketbase as EngineHealth["pocketbase"],
                dokploy:    health.dokploy    as EngineHealth["dokploy"],
            });

            if (health.dokploy === "offline") {
                setError("Dokploy is offline. Start it via: temp_repos/dokploy");
                setServices([]);
                return;
            }

            const raw = await sovereignBackend.listServices();
            const mapped: Service[] = raw.map(svc => ({
                ...svc,
                node:       "local-node-01",
                meshStatus: svc.status === "running" ? "ON_GRID" : "OFF_GRID",
            }));

            setServices(mapped);
        } catch (e: any) {
            setError(e?.message ?? "Failed to reach local fleet.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => { discoverFleet(); }, [discoverFleet]);

    useEffect(() => {
        if (selectedService?.shadowAddress) {
            setActiveAnalytics(SurfaceMesh.getAnalytics(selectedService.shadowAddress as any));
        }
    }, [selectedService]);

    // ── Actions ──────────────────────────────────────────────────────────────

    const handleAction = async (serviceId: string, action: "start" | "stop" | "restart") => {
        setActionLoading(`${serviceId}-${action}`);
        try {
            if (action === "start")   await sovereignBackend.startService(serviceId);
            if (action === "stop")    await sovereignBackend.stopService(serviceId);
            if (action === "restart") { await sovereignBackend.stopService(serviceId); await sovereignBackend.startService(serviceId); }
            await discoverFleet();
        } finally {
            setActionLoading(null);
        }
    };

    const handleLaunch = async () => {
        const id       = Math.random().toString(36).substring(7);
        const logicHash = LogicBitConverter.convert({ name: newService.name, type: newService.type });

        const shadowRes = await ShadowGateway.publish(logicHash);
        const seo: SEOMetadata = {
            title:       `${newService.name} | Sovereign Application`,
            description: `Decentralized instance of ${newService.name} manifested via Aether Core.`,
            keywords:    ["Aether", "Sovereign", "P2P", newService.name],
            indexable:   newService.mirror,
        };
        if (newService.mirror) await SurfaceMesh.sendBeacon(logicHash, seo);

        const s: Service = {
            ...newService,
            id,
            type:      "application",
            status:    "deploying",
            cpu:       "—",
            ram:       "—",
            node:      "local-node-01",
            url:       `http://localhost:3001`,
            shadowAddress: shadowRes.address,
            meshStatus:    (["ON_GRID","DISCOVERING","OFF_GRID"].includes(shadowRes.status) ? shadowRes.status : "DISCOVERING") as "ON_GRID" | "DISCOVERING" | "OFF_GRID",
            isMirrored:    newService.mirror,
            seoMetadata:   seo,
        };
        setServices(prev => [s, ...prev]);
        await discoverFleet();
    };

    // ── Filtered list ────────────────────────────────────────────────────────

    const filtered = services.filter(s => {
        const matchText = s.name.toLowerCase().includes(filter.toLowerCase());
        const matchType = typeFilter === "All"
            || (typeFilter === "Apps"      && s.type === "application")
            || (typeFilter === "Databases" && s.type === "database")
            || (typeFilter === "Services"  && s.type === "service");
        return matchText && matchType;
    });

    const running  = services.filter(s => s.status === "running").length;
    const deploying = services.filter(s => s.status === "deploying").length;

    // ─────────────────────────────────────────────────────────────────────────
    // Render
    // ─────────────────────────────────────────────────────────────────────────

    return (
        <div className="h-full flex flex-col bg-space-black/20 overflow-hidden">

            {/* ── Header ── */}
            <div className="p-8 glass-surface border-b border-glass-border">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-sovereign-teal/10 rounded-2xl border border-sovereign-teal/20 shadow-lg shadow-sovereign-teal/5">
                            <ShipIcon className="w-6 h-6 text-sovereign-teal" />
                        </div>
                        <div>
                            <h2 className="font-mono uppercase tracking-[0.2em] text-sm font-black text-white">Sovereign Fleet Management</h2>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Local-First · Dokploy · PocketBase · Self-Hosted</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Engine health badges */}
                        <div className="flex gap-2">
                            {(["pocketbase", "dokploy"] as const).map(eng => (
                                <div key={eng} className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.03] border border-glass-border rounded-xl">
                                    <div className={`w-1.5 h-1.5 rounded-full ${healthDot(engineHealth[eng])}`} />
                                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">{eng}</span>
                                </div>
                            ))}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                            onClick={discoverFleet}
                            className="p-3 glass-surface border border-glass-border rounded-xl hover:border-sovereign-teal/30 text-muted-foreground transition-all"
                        >
                            <RefreshCw className={`w-5 h-5 ${isLoading ? "animate-spin" : ""}`} />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                            onClick={() => setIsLaunchOpen(true)}
                            className="px-6 py-3 bg-sovereign-teal/10 hover:bg-sovereign-teal/20 text-sovereign-teal border border-sovereign-teal/30 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3"
                        >
                            <Plus className="w-4 h-4" />
                            Launch Instance
                        </motion.button>

                        <button className="p-3 glass-surface border border-glass-border rounded-xl hover:border-sovereign-teal/30 text-muted-foreground transition-all">
                            <Settings className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { label: "Total Services",    val: services.length.toString(), icon: Server,   color: "text-blue-400" },
                        { label: "Running",           val: running.toString(),          icon: Activity, color: "text-sovereign-teal" },
                        { label: "Deploying",         val: deploying.toString(),        icon: Zap,      color: "text-purple-400" },
                        { label: "Local Stack",       val: engineHealth.dokploy === "online" ? "Online" : "Offline", icon: Cpu, color: engineHealth.dokploy === "online" ? "text-sovereign-teal" : "text-red-400" },
                    ].map((stat, i) => (
                        <div key={i} className="p-4 rounded-2xl bg-white/[0.02] border border-glass-border flex items-center gap-4">
                            <div className={`p-2.5 rounded-xl bg-white/5 ${stat.color}`}>
                                <stat.icon className="w-4 h-4" />
                            </div>
                            <div>
                                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block mb-1">{stat.label}</span>
                                <span className="text-sm font-black text-white tracking-widest">{stat.val}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Main Fleet Content ── */}
            <div className="flex-1 overflow-auto custom-scrollbar p-8">

                {/* Error banner */}
                {error && (
                    <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                        <p className="text-[10px] font-mono text-red-300 uppercase tracking-widest">{error}</p>
                        <button onClick={() => setError(null)} className="ml-auto text-red-400 hover:text-red-200">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {/* Dokploy offline helper */}
                {engineHealth.dokploy === "offline" && !isLoading && (
                    <div className="mb-6 p-6 rounded-3xl bg-white/[0.02] border border-glass-border">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <WifiOff className="w-4 h-4 text-red-400" /> Dokploy not detected on localhost:3000
                        </p>
                        <p className="text-[9px] font-mono text-slate-600 leading-relaxed">
                            Start it with: <span className="text-sovereign-teal">cd temp_repos/dokploy &amp;&amp; npm install &amp;&amp; npm run dev</span>
                        </p>
                    </div>
                )}

                {/* Filter bar */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex-1 max-w-md relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Filter fleet instances..."
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="w-full bg-white/[0.03] border border-glass-border rounded-2xl py-3 pl-12 pr-4 text-[10px] font-mono outline-none focus:border-sovereign-teal/50 transition-all uppercase tracking-widest"
                        />
                    </div>
                    <div className="flex gap-2">
                        {(["All", "Apps", "Databases", "Services"] as const).map(t => (
                            <button
                                key={t}
                                onClick={() => setTypeFilter(t)}
                                className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-colors ${typeFilter === t
                                    ? "border-sovereign-teal/40 bg-sovereign-teal/10 text-sovereign-teal"
                                    : "border-glass-border hover:bg-white/5"
                                }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Loading skeleton */}
                {isLoading && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="glass-surface border border-glass-border rounded-3xl p-6 animate-pulse">
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-3 bg-white/5 rounded w-1/2" />
                                        <div className="h-2 bg-white/5 rounded w-1/3" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty state */}
                {!isLoading && filtered.length === 0 && !error && (
                    <div className="text-center py-20">
                        <div className="w-16 h-16 rounded-full bg-white/5 border border-glass-border flex items-center justify-center mx-auto mb-4">
                            <Server className="w-8 h-8 text-slate-600" />
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">No services found</p>
                        <p className="text-[9px] text-slate-700 mt-2 tracking-widest">Launch an instance or connect Dokploy.</p>
                    </div>
                )}

                {/* Service cards */}
                {!isLoading && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <AnimatePresence mode="popLayout">
                            {filtered.map((service) => (
                                <motion.div
                                    key={service.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="group relative glass-surface border border-glass-border hover:border-sovereign-teal/30 rounded-3xl p-6 transition-all duration-300"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-sovereign-teal/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />

                                    <div className="flex items-start justify-between relative z-10">
                                        <div className="flex items-start gap-4">
                                            <div className={`p-4 rounded-2xl bg-white/5 border border-glass-border ${statusColor(service.status)}`}>
                                                {service.type === "application" ? <Globe className="w-6 h-6" /> :
                                                    service.type === "database" ? <Database className="w-6 h-6" /> :
                                                        <Zap className="w-6 h-6" />}
                                            </div>
                                            <div onClick={() => setSelectedService(service)} className="cursor-pointer">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-black text-white text-sm tracking-widest uppercase">{service.name}</h3>
                                                    <span className={`text-[8px] px-2 py-0.5 rounded-full font-bold tracking-widest ${
                                                        service.status === "running"   ? "bg-sovereign-teal/10 text-sovereign-teal border border-sovereign-teal/20" :
                                                        service.status === "deploying" ? "bg-purple-400/10 text-purple-400 border border-purple-400/20 animate-pulse" :
                                                        service.status === "error"     ? "bg-red-400/10 text-red-400 border border-red-400/20" :
                                                                                         "bg-white/5 text-slate-500 border border-glass-border"
                                                    }`}>{service.status}</span>
                                                </div>
                                                <div className="flex items-center gap-3 text-[9px] font-mono font-bold text-slate-500 tracking-widest uppercase">
                                                    <span className="flex items-center gap-1.5"><Server className="w-3 h-3" /> {service.node}</span>
                                                    <span className="w-1 h-1 rounded-full bg-slate-700" />
                                                    <span className={service.meshStatus === "ON_GRID" ? "text-sovereign-teal" : "text-slate-600"}>
                                                        {service.meshStatus ?? "OFF_GRID"}
                                                    </span>
                                                </div>
                                                {service.url && (
                                                    <div className="mt-1 text-[8px] font-mono text-royal-blue/70 truncate max-w-[200px]">{service.url}</div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleAction(service.id, "start")}
                                                disabled={!!actionLoading}
                                                className="p-2.5 rounded-xl bg-white/5 border border-glass-border hover:border-sovereign-teal/30 hover:bg-sovereign-teal/10 text-slate-400 hover:text-sovereign-teal transition-all shadow-sm disabled:opacity-40"
                                                title="Start"
                                            >
                                                {actionLoading === `${service.id}-start`
                                                    ? <RefreshCw className="w-4 h-4 animate-spin" />
                                                    : <Play className="w-4 h-4" />}
                                            </button>
                                            <button
                                                onClick={() => handleAction(service.id, "stop")}
                                                disabled={!!actionLoading}
                                                className="p-2.5 rounded-xl bg-white/5 border border-glass-border hover:border-red-400/30 hover:bg-red-400/10 text-slate-400 hover:text-red-400 transition-all shadow-sm disabled:opacity-40"
                                                title="Stop"
                                            >
                                                {actionLoading === `${service.id}-stop`
                                                    ? <RefreshCw className="w-4 h-4 animate-spin" />
                                                    : <Square className="w-4 h-4" />}
                                            </button>
                                            <button
                                                onClick={() => handleAction(service.id, "restart")}
                                                disabled={!!actionLoading}
                                                className="p-2.5 rounded-xl bg-white/5 border border-glass-border hover:border-purple-400/30 hover:bg-purple-400/10 text-slate-400 hover:text-purple-400 transition-all shadow-sm disabled:opacity-40"
                                                title="Restart"
                                            >
                                                <RotateCcw className="w-4 h-4" />
                                            </button>
                                            {service.url && (
                                                <a href={service.url} target="_blank" rel="noreferrer"
                                                    className="p-2.5 rounded-xl bg-white/5 border border-glass-border hover:border-blue-400/30 hover:bg-blue-400/10 text-slate-400 hover:text-blue-400 transition-all shadow-sm"
                                                    title="Open"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-8 grid grid-cols-2 gap-4">
                                        <div className="p-3 rounded-2xl bg-white/[0.02] border border-glass-border">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5"><Cpu className="w-3 h-3" /> Compute</span>
                                                <span className="text-[9px] font-bold text-sovereign-teal">{service.cpu ?? "—"}</span>
                                            </div>
                                            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                <div className="h-full bg-sovereign-teal/40" style={{ width: service.cpu?.endsWith("%") ? service.cpu : "5%" }} />
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-2xl bg-white/[0.02] border border-glass-border">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5"><Layers className="w-3 h-3" /> Memory</span>
                                                <span className="text-[9px] font-bold text-purple-400">{service.ram ?? "—"}</span>
                                            </div>
                                            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                <div className="h-full bg-purple-400/40" style={{ width: "30%" }} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-6 pt-6 border-t border-glass-border flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-[8px] font-mono text-slate-600 uppercase tracking-widest">
                                            <span className={`capitalize ${service.type === "application" ? "text-blue-400/60" : service.type === "database" ? "text-purple-400/60" : "text-slate-500"}`}>
                                                {service.type}
                                            </span>
                                            {service.projectId && (
                                                <>
                                                    <span className="w-px h-2 bg-slate-800" />
                                                    <span>proj:{service.projectId.slice(0, 8)}</span>
                                                </>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => setSelectedService(service)}
                                            className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors"
                                        >
                                            View Details <ChevronRight className="w-3 h-3" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>

            {/* ── Launch Wizard ── */}
            <AnimatePresence>
                {isLaunchOpen && (
                    <div className="absolute inset-0 z-[100] flex items-center justify-center p-8 bg-black/80 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                            className="w-full max-w-xl glass-surface p-10 rounded-[3rem] border border-glass-border shadow-2xl relative bg-space-black/60 overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1.5 sovereign-gradient opacity-60" />
                            <div className="flex items-center justify-between mb-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-sovereign-teal/10 border border-sovereign-teal/20 flex items-center justify-center">
                                        <ShipIcon className="w-6 h-6 text-sovereign-teal" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-black font-mono uppercase tracking-[0.2em]">Instance Synthesis</h3>
                                        <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-mono">Step {launchStep} of 3 · Local Stack</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsLaunchOpen(false)} className="p-2 text-muted-foreground hover:text-white"><X className="w-6 h-6" /></button>
                            </div>

                            {launchStep === 1 && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3 block font-bold">Fleet Designation</label>
                                        <input
                                            autoFocus type="text"
                                            value={newService.name}
                                            onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                                            placeholder="e.g. edge-compute-gamma"
                                            className="w-full bg-white/5 border border-glass-border rounded-2xl px-6 py-4 outline-none focus:border-sovereign-teal/50 transition-all font-mono text-sm"
                                        />
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        {["App", "DB", "Service"].map(t => (
                                            <button
                                                key={t}
                                                onClick={() => setNewService({ ...newService, type: t as any })}
                                                className={`p-6 rounded-3xl border transition-all flex flex-col items-center gap-3 ${newService.type === t ? "bg-sovereign-teal/10 border-sovereign-teal/40 text-sovereign-teal shadow-xl shadow-sovereign-teal/10" : "bg-white/5 border-glass-border text-muted-foreground"}`}
                                            >
                                                {t === "App" ? <Globe className="w-6 h-6" /> : t === "DB" ? <Database className="w-6 h-6" /> : <Zap className="w-6 h-6" />}
                                                <span className="text-[9px] font-black uppercase tracking-widest">{t}</span>
                                            </button>
                                        ))}
                                    </div>
                                    <div className="flex items-center justify-between p-6 rounded-3xl bg-white/5 border border-glass-border">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-2 rounded-xl ${newService.mirror ? "bg-sovereign-teal/20 text-sovereign-teal" : "bg-slate-800 text-slate-500"}`}>
                                                <Search className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="text-[10px] font-black uppercase tracking-widest text-white">Surface Web Mirroring</h4>
                                                <p className="text-[8px] text-slate-500 uppercase tracking-widest mt-1">Enable indexing on Public Gateways</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setNewService({ ...newService, mirror: !newService.mirror })}
                                            className={`w-12 h-6 rounded-full relative transition-all ${newService.mirror ? "bg-sovereign-teal" : "bg-slate-700"}`}
                                        >
                                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${newService.mirror ? "right-1" : "left-1"}`} />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {launchStep === 2 && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3 block font-bold">Target Node</label>
                                        <div className="grid grid-cols-1 gap-3">
                                            {["local-node-01", "local-node-02", "docker-primary"].map(n => (
                                                <button
                                                    key={n}
                                                    onClick={() => setNewService({ ...newService, node: n })}
                                                    className={`p-5 rounded-2xl border text-left transition-all flex items-center justify-between ${newService.node === n ? "bg-sovereign-teal/10 border-sovereign-teal/40 text-sovereign-teal" : "bg-white/5 border-glass-border text-muted-foreground"}`}
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <Server className="w-5 h-5" />
                                                        <span className="text-[10px] font-mono uppercase tracking-[0.2em]">{n}</span>
                                                    </div>
                                                    {newService.node === n && <CheckCircle2 className="w-4 h-4" />}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {launchStep === 3 && (
                                <div className="space-y-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div className="w-24 h-24 rounded-full bg-sovereign-teal/20 border-2 border-sovereign-teal/40 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-sovereign-teal/20">
                                        <Zap className="w-10 h-10 text-sovereign-teal animate-pulse" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black uppercase tracking-[0.3em] mb-4">Protocol Ready</h3>
                                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest leading-relaxed px-12 opacity-60">
                                            Instance <span className="text-foreground">{newService.name}</span> will be initialized on <span className="text-foreground">{newService.node}</span> via local Dokploy.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="flex items-center gap-4 mt-12 pt-8 border-t border-glass-border">
                                {launchStep > 1 && (
                                    <button
                                        onClick={() => setLaunchStep(launchStep - 1)}
                                        className="px-8 py-4 border border-glass-border rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:bg-white/5 transition-all"
                                    >Back</button>
                                )}
                                <button
                                    onClick={() => {
                                        if (launchStep < 3) setLaunchStep(launchStep + 1);
                                        else { handleLaunch(); setIsLaunchOpen(false); setLaunchStep(1); }
                                    }}
                                    className="flex-1 py-4 sovereign-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] shadow-2xl transition-all"
                                >
                                    {launchStep === 3 ? "Initialize Mesh" : "Proceed"}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* ── Service Detail Panel ── */}
            <AnimatePresence>
                {selectedService && (
                    <div className="absolute inset-0 z-[120] flex items-center justify-end p-8">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                            className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ x: 600, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 600, opacity: 0 }}
                            className="relative w-full max-w-4xl h-full glass-surface rounded-l-[4rem] border-l border-glass-border shadow-2xl bg-space-black/40 flex flex-col overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-1.5 h-full sovereign-gradient opacity-40" />
                            <div className="p-12 border-b border-glass-border flex items-center justify-between bg-black/40">
                                <div className="flex items-center gap-6">
                                    <div className="p-5 rounded-3xl bg-white/5 border border-glass-border">
                                        {selectedService.type === "application"
                                            ? <Globe className="w-8 h-8 text-sovereign-teal" />
                                            : <Database className="w-8 h-8 text-purple-400" />}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black uppercase tracking-[0.2em] mb-2">{selectedService.name}</h3>
                                        <div className="flex items-center gap-4 text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                                            <span className={`flex items-center gap-2 font-black ${statusColor(selectedService.status)}`}>
                                                <div className={`w-2 h-2 rounded-full ${selectedService.status === "running" ? "bg-sovereign-teal" : "bg-slate-500"}`} />
                                                {selectedService.status}
                                            </span>
                                            <span className="w-px h-3 bg-glass-border" />
                                            <span>{selectedService.node}</span>
                                            <span className="w-px h-3 bg-glass-border" />
                                            <span className="capitalize">{selectedService.type}</span>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={() => setSelectedService(null)} className="p-4 text-muted-foreground hover:text-white transition-all">
                                    <X className="w-8 h-8" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-auto p-12 custom-scrollbar space-y-12">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <FleetMetric label="Compute Grid" value={selectedService.cpu ?? "—"} icon={<Cpu className="w-5 h-5" />} />
                                    <FleetMetric label="Memory Layer" value={selectedService.ram ?? "—"} icon={<Layers className="w-5 h-5" />} />
                                    <FleetMetric label="Mesh Status" value={selectedService.meshStatus ?? "OFF_GRID"} icon={<Activity className="w-5 h-5" />} />
                                </div>

                                <div className="space-y-6">
                                    <h4 className="text-xs font-black uppercase tracking-[0.3em] flex items-center gap-3">
                                        <Terminal className="w-4 h-4 text-sovereign-teal" /> Instance Telemetry
                                    </h4>
                                    <div className="bg-black/80 rounded-3xl border border-glass-border p-8 font-mono text-[11px] leading-relaxed shadow-inner h-48 overflow-auto custom-scrollbar">
                                        <div className="text-slate-500 mb-2">[{new Date().toLocaleTimeString()}] SOVEREIGN_ENGINE_BOOT: Local PocketBase + Dokploy stack...</div>
                                        <div className="text-sovereign-teal mb-2">[{new Date().toLocaleTimeString()}] MESH_PROTOCOL: PocketBase health OK → {selectedService.status}</div>
                                        <div className="text-blue-400 mb-2">[{new Date().toLocaleTimeString()}] DOK_SERVICE: {selectedService.name} → {selectedService.id}</div>
                                        {selectedService.url && (
                                            <div className="text-emerald-400 mb-2">[{new Date().toLocaleTimeString()}] ENDPOINT: {selectedService.url}</div>
                                        )}
                                        {selectedService.isMirrored && (
                                            <div className="text-purple-400 mb-2">[{new Date().toLocaleTimeString()}] SURFACE_MIRROR: beacon active.</div>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <h4 className="text-xs font-black uppercase tracking-[0.3em] flex items-center gap-3">
                                        <BarChart3 className="w-4 h-4 text-purple-400" /> Surface Pulse
                                    </h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        {[
                                            { label: "Mirror Visitors", val: activeAnalytics?.surfaceVisitors ?? 0, color: "text-white" },
                                            { label: "Search Rank",     val: `#${activeAnalytics?.searchRanking ?? "--"}`, color: "text-sovereign-teal" },
                                            { label: "Mesh Peers",      val: activeAnalytics?.shadowPeers ?? 0, color: "text-purple-400" },
                                            { label: "Resonance",       val: `${Math.floor((activeAnalytics?.resonanceRate ?? 0) * 100)}%`, color: "text-blue-400" },
                                        ].map(m => (
                                            <div key={m.label} className="p-4 rounded-3xl bg-white/5 border border-glass-border">
                                                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block mb-1">{m.label}</span>
                                                <span className={`text-lg font-black ${m.color}`}>{m.val}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="p-12 border-t border-glass-border bg-black/60 grid grid-cols-3 gap-6">
                                <button
                                    onClick={() => handleAction(selectedService.id, "restart")}
                                    className="py-5 bg-white/5 border border-glass-border rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white/10 transition-all flex items-center justify-center gap-3"
                                >
                                    <RotateCcw className="w-4 h-4" /> Restart
                                </button>
                                <button className="py-5 bg-white/5 border border-glass-border rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                                    <Settings className="w-4 h-4" /> Configure
                                </button>
                                {selectedService.url ? (
                                    <a href={selectedService.url} target="_blank" rel="noreferrer"
                                        className="py-5 sovereign-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] shadow-xl flex items-center justify-center gap-3"
                                    >
                                        <ExternalLink className="w-4 h-4" /> Visit Launch
                                    </a>
                                ) : (
                                    <button className="py-5 sovereign-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] shadow-xl flex items-center justify-center gap-3 opacity-50 cursor-not-allowed">
                                        <ExternalLink className="w-4 h-4" /> No URL
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* ── Status Bar ── */}
            <div className="h-12 glass-surface border-t border-glass-border flex items-center justify-between px-8 bg-black/60">
                <div className="flex items-center gap-4 text-[9px] font-mono text-slate-500">
                    <span className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${engineHealth.dokploy === "online" ? "bg-sovereign-teal animate-pulse" : "bg-red-500"}`} />
                        {engineHealth.dokploy === "online" ? "FLEET STABLE" : "FLEET OFFLINE"}
                    </span>
                    <span className="w-px h-3 bg-slate-800" />
                    <span className="flex items-center gap-2 text-purple-400">
                        <Terminal className="w-3 h-3" /> {engineHealth.pocketbase === "online" ? "PB ACTIVE" : "PB OFFLINE"}
                    </span>
                    <span className="w-px h-3 bg-slate-800" />
                    <span className="uppercase tracking-widest">{services.length} services</span>
                </div>
                <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-widest text-slate-500">
                    <span onClick={discoverFleet} className="hover:text-white cursor-pointer transition-colors flex items-center gap-1.5">
                        <RefreshCw className="w-3 h-3" /> Refresh
                    </span>
                    <span className="hover:text-white cursor-pointer transition-colors">Mesh Config</span>
                </div>
            </div>
        </div>
    );
}

function FleetMetric({ label, value, icon }: any) {
    return (
        <div className="glass-surface p-6 rounded-3xl border border-glass-border bg-white/[0.02] hover:border-sovereign-teal/30 transition-all">
            <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/5 rounded-2xl border border-glass-border">{icon}</div>
                <BarChart3 className="w-4 h-4 text-slate-500 opacity-20" />
            </div>
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">{label}</span>
            <span className="text-xl font-black text-white font-mono tracking-widest">{value}</span>
        </div>
    );
}

export default Ship;
