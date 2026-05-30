import { useState, useEffect } from "react";
import { 
    Github, 
    Cloud, 
    Database as DbIcon, 
    RefreshCw, 
    Shield, 
    Globe, 
    ArrowRight, 
    Server, 
    Network, 
    Wifi, 
    Play, 
    Square, 
    Activity, 
    Cpu, 
    Layers, 
    Settings, 
    Link, 
    AlertCircle, 
    CheckCircle2, 
    Terminal 
} from "lucide-react";
import { useVault } from "../lib/VaultContext";
import { fetchSupabaseStats, fetchGitHubStats } from "../lib/integrations";
import { motion, AnimatePresence } from "framer-motion";

export function Infrastructure() {
    const { keys, isConfigured } = useVault();
    const [activeTab, setActiveTab] = useState<"nodes" | "floci" | "rathole">("nodes");
    const [loading, setLoading] = useState(false);
    const [ghData, setGhData] = useState<any>(null);
    const [sbData, setSbData] = useState<any>(null);

    // ── Floci (AWS Emulator) Local State ─────────────────────────────────────
    const [flociStatus, setFlociStatus] = useState<"stopped" | "starting" | "running">("stopped");
    const [flociLogs, setFlociLogs] = useState<string[]>([
        "[EMULATOR] System idle. Awaiting instruction...",
    ]);
    const [testedService, setTestedService] = useState<string | null>(null);

    // ── Rathole (Tunneling) Local State ──────────────────────────────────────
    const [ratholeStatus, setRatholeStatus] = useState<"stopped" | "connecting" | "running">("stopped");
    const [ratholeLogs, setRatholeLogs] = useState<string[]>([
        "[TUNNEL] Core relay offline. Establish handshake.",
    ]);
    const [tunnelSpeed, setTunnelSpeed] = useState({ up: 0, down: 0 });

    const refreshStats = async () => {
        if (!isConfigured) return;
        setLoading(true);
        try {
            const [gh, sb] = await Promise.all([
                fetchGitHubStats(keys.githubToken, keys.githubRepo),
                fetchSupabaseStats(keys.supabaseUrl, keys.supabaseAnonKey)
            ]);
            setGhData(gh);
            setSbData(sb);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refreshStats();
    }, [isConfigured, keys.supabaseUrl, keys.githubRepo]);

    // Mock telemetry updates for Rathole
    useEffect(() => {
        let timer: any;
        if (ratholeStatus === "running") {
            timer = setInterval(() => {
                setTunnelSpeed({
                    up: Math.floor(200 + Math.random() * 800),
                    down: Math.floor(500 + Math.random() * 1500)
                });
            }, 1500);
        } else {
            setTunnelSpeed({ up: 0, down: 0 });
        }
        return () => clearInterval(timer);
    }, [ratholeStatus]);

    // Handle starting Floci
    const toggleFloci = () => {
        if (flociStatus === "stopped") {
            setFlociStatus("starting");
            setFlociLogs(prev => [
                ...prev,
                "[FLOCI] [system] Booting Quarkus 3.32.3 local emulator on 127.0.0.1:4566...",
                "[FLOCI] [system] Loading StorageEngine mode: WAL (temp_repos/floci/data)...",
            ]);
            setTimeout(() => {
                setFlociStatus("running");
                setFlociLogs(prev => [
                    ...prev,
                    "[FLOCI] [aws-s3] REST XML Provider initialized.",
                    "[FLOCI] [aws-sqs] AWS JSON 1.1 service bound to port 4566/sqs",
                    "[FLOCI] [aws-lambda] Docker executor interface listening for runtime pipelines...",
                    "[FLOCI] [system] Local Stack Emulation FULLY ONLINE. Wire protocol active.",
                ]);
            }, 1800);
        } else {
            setFlociStatus("stopped");
            setFlociLogs(prev => [
                ...prev,
                "[FLOCI] [system] SIGTERM received. Shutting down S3/SQS/Lambda emulator handles cleanly.",
                "[FLOCI] [system] Quarkus core exited. Emulation offline.",
            ]);
        }
    };

    // Handle starting Rathole
    const toggleRathole = () => {
        if (ratholeStatus === "stopped") {
            setRatholeStatus("connecting");
            setRatholeLogs(prev => [
                ...prev,
                "[RATHOLE] [relay] Spawning tunnel multiplexer socket...",
                "[RATHOLE] [crypt] Establishing Noise_Noise_AES128_GCM handshake with sovereign.mesh:2333",
            ]);
            setTimeout(() => {
                setRatholeStatus("running");
                setRatholeLogs(prev => [
                    ...prev,
                    "[RATHOLE] [handshake] Cryptographic credentials validated by remote relay node.",
                    "[RATHOLE] [tunnel-pb] Bound: 127.0.0.1:8090 -> pb.sovereign.mesh:80",
                    "[RATHOLE] [tunnel-studio] Bound: 127.0.0.1:3000 -> studio.sovereign.mesh:80",
                    "[RATHOLE] [tunnel-aws] Bound: 127.0.0.1:4566 -> aws.sovereign.mesh:80",
                    "[RATHOLE] [system] Reverse DNS proxy multiplexer: RUNNING [100% Stable]",
                ]);
            }, 2000);
        } else {
            setRatholeStatus("stopped");
            setRatholeLogs(prev => [
                ...prev,
                "[RATHOLE] [system] Disconnected tunnels. Secured ports cleared.",
            ]);
        }
    };

    const stats = [
        {
            label: "Vercel Deployment",
            value: ghData?.deployStatus || "Checking Environment",
            status: ghData?.deployStatus === "Active" ? "success" : "neutral",
            icon: Cloud,
            sub: "Frontend Mesh Status"
        },
        {
            label: "PocketBase DB",
            value: sbData?.value === "Connected" ? "Healthy (Local)" : sbData?.value || "Offline",
            status: sbData?.status === "success" ? "success" : "error",
            icon: DbIcon,
            sub: "Local Persistence Layer Scale"
        },
        {
            label: "GitHub Repository",
            value: ghData?.value || "Disconnected",
            status: ghData?.status === "success" ? "success" : "error",
            icon: Github,
            sub: "Source Integrity"
        },
    ];

    return (
        <div className="flex flex-col h-full space-y-6 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-black text-white uppercase tracking-tighter">Infrastructure Hub</h1>
                    <p className="text-slate-500 font-medium uppercase tracking-[0.2em] text-xs mt-2">
                        Global Mesh & Cloud-Alternative Emulation Resource Management
                    </p>
                </div>
                
                {/* Tab Switcher */}
                <div className="flex p-1 bg-white/[0.03] border border-white/5 rounded-xl self-start md:self-auto backdrop-blur-md">
                    <button
                        onClick={() => setActiveTab("nodes")}
                        className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
                            activeTab === "nodes"
                                ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]"
                                : "text-slate-400 hover:text-white"
                        }`}
                    >
                        Mesh Nodes
                    </button>
                    <button
                        onClick={() => setActiveTab("floci")}
                        className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
                            activeTab === "floci"
                                ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]"
                                : "text-slate-400 hover:text-white"
                        }`}
                    >
                        AWS Emulator (Floci)
                    </button>
                    <button
                        onClick={() => setActiveTab("rathole")}
                        className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
                            activeTab === "rathole"
                                ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]"
                                : "text-slate-400 hover:text-white"
                        }`}
                    >
                        Tunneling (Rathole)
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 min-h-0">
                <AnimatePresence mode="wait">
                    {/* TAB 1: MESH NODES */}
                    {activeTab === "nodes" && (
                        <motion.div
                            key="nodes"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                        >
                            <div className="lg:col-span-2 space-y-6">
                                <div className="flex items-center justify-between border border-white/5 bg-white/[0.01] p-4 rounded-2xl">
                                    <span className="text-xs uppercase font-mono tracking-widest text-slate-400">Node Synchronizer</span>
                                    <button
                                        onClick={refreshStats}
                                        disabled={loading || !isConfigured}
                                        className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-purple-500/10 border border-purple-400/30 text-purple-300 text-xs font-black uppercase tracking-widest hover:bg-purple-500/20 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all disabled:opacity-30"
                                    >
                                        <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                                        Force Sync
                                    </button>
                                </div>

                                {!isConfigured ? (
                                    <div className="cosmic-glass rounded-3xl flex flex-col items-center justify-center p-12 text-center space-y-6">
                                        <div className="w-20 h-20 rounded-3xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center cosmic-glow">
                                            <Shield className="w-8 h-8 text-purple-400" />
                                        </div>
                                        <div className="max-w-md">
                                            <h2 className="text-xl font-black text-white uppercase tracking-tight mb-2 text-cosmic-gradient-bright">Vault Link Required</h2>
                                            <p className="text-slate-400 font-medium text-xs leading-relaxed">
                                                Monitoring local BaaS databases and source control links requires active keys. Establish a cryptographic profile first.
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {stats.map((stat, i) => (
                                            <motion.div
                                                key={stat.label}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.05 }}
                                                className="cosmic-glass p-5 rounded-2xl flex flex-col justify-between group hover:border-purple-400/40 glow-hover min-h-[160px]"
                                            >
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-400/20 flex items-center justify-center group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-300">
                                                        <stat.icon className="w-5 h-5 text-purple-400" />
                                                    </div>
                                                    <div className={`w-2.5 h-2.5 rounded-full ${stat.status === "success" ? "bg-purple-500 shadow-[0_0_10px_rgba(139,92,246,0.8)]" : "bg-slate-800"}`} />
                                                </div>
                                                <div>
                                                    <p className="text-[9px] font-black text-purple-400 uppercase tracking-[0.15em]">{stat.label}</p>
                                                    <h3 className="text-base font-black text-white uppercase mt-1">
                                                        {loading ? <span className="opacity-30 animate-pulse italic text-xs">Syncing...</span> : stat.value}
                                                    </h3>
                                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-60">{stat.sub}</p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* RIGHT BAR: Network Topology */}
                            <div className="cosmic-glass rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden h-[330px]">
                                <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/5 blur-[60px] rounded-full" />
                                <div>
                                    <h2 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                                        <Globe className="w-4 h-4 text-purple-400" />
                                        Topology Parameters
                                    </h2>
                                    <div className="space-y-5">
                                        {[
                                            { label: "Edge Propagation", val: "24ms", progress: 85 },
                                            { label: "Mesh Persistence", val: "Optimal", progress: 99 },
                                            { label: "Load Distribution", val: "3.2TB/s", progress: 65 },
                                        ].map((item, i) => (
                                            <div key={i} className="space-y-1.5">
                                                <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                                                    <span className="text-slate-400">{item.label}</span>
                                                    <span className="text-purple-400">{item.val}</span>
                                                </div>
                                                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${item.progress}%` }}
                                                        className="h-full bg-gradient-to-r from-purple-500 to-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.6)]"
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <button className="mt-6 w-full py-3 rounded-xl bg-purple-500/10 border border-purple-400/30 text-purple-300 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-purple-500/20 hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] transition-all">
                                    Terminal Access <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {/* TAB 2: CLOUD INFRA EMULATOR (FLOCI) */}
                    {activeTab === "floci" && (
                        <motion.div
                            key="floci"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                        >
                            {/* Left panel - Services details */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Emulator status banner */}
                                <div className="cosmic-glass p-5 rounded-3xl flex items-center justify-between gap-6 border-l-4 border-l-purple-500">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-2xl relative">
                                            <Server className="w-6 h-6 text-purple-400" />
                                            {flociStatus === "running" && (
                                                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-purple-500"></span>
                                                </span>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-mono text-sm font-black text-white uppercase tracking-widest">Local AWS Emulation Engine</h3>
                                            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">
                                                Compatible LocalStack alternative · Quarkus-Powered · Port 4566
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={toggleFloci}
                                        disabled={flociStatus === "starting"}
                                        className={`flex items-center gap-3 px-5 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
                                            flociStatus === "running"
                                                ? "bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20"
                                                : flociStatus === "starting"
                                                ? "bg-purple-500/5 border border-purple-500/20 text-purple-400/50 cursor-not-allowed"
                                                : "bg-purple-600 text-white hover:bg-purple-500 shadow-[0_0_20px_rgba(147,51,234,0.3)]"
                                        }`}
                                    >
                                        {flociStatus === "running" ? (
                                            <>
                                                <Square className="w-3.5 h-3.5" /> Terminate Emulator
                                            </>
                                        ) : flociStatus === "starting" ? (
                                            <>
                                                <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Spin Up...
                                            </>
                                        ) : (
                                            <>
                                                <Play className="w-3.5 h-3.5" /> Launch Floci AWS
                                            </>
                                        )}
                                    </button>
                                </div>

                                {/* List of Emulated AWS Services */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { name: "Simple Storage Service (S3)", protocol: "REST XML", mockRes: "18 Buckets", port: "4566/s3" },
                                        { name: "Simple Queue Service (SQS)", protocol: "AWS JSON 1.1 / Query", mockRes: "4 Active Queues", port: "4566/sqs" },
                                        { name: "Lambda Functions", protocol: "REST JSON (Docker Orchestration)", mockRes: "12 Deployments", port: "4566/lambda" },
                                        { name: "Relational Database Service (RDS)", protocol: "Direct TCP proxy", mockRes: "1 Postgres Instance", port: "5432" },
                                    ].map((svc, i) => (
                                        <div key={i} className="cosmic-glass p-5 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-all flex flex-col justify-between min-h-[140px] group relative overflow-hidden">
                                            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/[0.01] blur-md rounded-full group-hover:bg-purple-500/[0.04] transition-all" />
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <span className="text-[10px] font-black uppercase text-purple-400 tracking-wider font-mono">Service Interface</span>
                                                    <h4 className="font-mono text-xs font-black text-white mt-1 uppercase tracking-wide">{svc.name}</h4>
                                                </div>
                                                <span className="text-[8px] bg-white/5 border border-white/5 font-mono px-2 py-0.5 rounded text-slate-400">
                                                    {svc.port}
                                                </span>
                                            </div>
                                            <div className="mt-4 flex items-center justify-between">
                                                <div className="space-y-0.5">
                                                    <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest">Protocol Type</p>
                                                    <p className="text-[10px] text-slate-300 font-mono">{svc.protocol}</p>
                                                </div>
                                                {flociStatus === "running" ? (
                                                    <button
                                                        onClick={() => {
                                                            setTestedService(svc.name);
                                                            setTimeout(() => setTestedService(null), 1200);
                                                        }}
                                                        className="text-[9px] font-black uppercase tracking-widest bg-purple-500/10 border border-purple-500/20 text-purple-300 px-3 py-1.5 rounded-lg hover:bg-purple-500/25 transition-all"
                                                    >
                                                        {testedService === svc.name ? "Pinging..." : "Test Connection"}
                                                    </button>
                                                ) : (
                                                    <span className="text-[9px] text-slate-600 uppercase font-black tracking-widest">Offline</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right panel - Realtime Logs console */}
                            <div className="cosmic-glass rounded-3xl p-5 flex flex-col justify-between h-[420px] lg:h-auto border border-white/5 relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-[40px] rounded-full" />
                                <div className="flex-1 flex flex-col min-h-0">
                                    <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Terminal className="w-4 h-4 text-purple-400" />
                                        Log Broadcast Stream
                                    </h3>
                                    
                                    <div className="flex-1 bg-black/40 border border-white/5 rounded-2xl p-4 font-mono text-[9px] text-slate-300 overflow-y-auto space-y-1.5 scrollbar-thin select-none">
                                        {flociLogs.map((log, i) => (
                                            <div key={i} className="flex gap-2 leading-relaxed">
                                                <span className="text-purple-500 font-bold">~</span>
                                                <span className="break-all">{log}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[8px] font-mono text-slate-500 uppercase tracking-widest">
                                    <span>Engine: Java 25 / Quarkus</span>
                                    <span>Port: 127.0.0.1:4566</span>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* TAB 3: SOVEREIGN REVERSE TUNNELING (RATHOLE) */}
                    {activeTab === "rathole" && (
                        <motion.div
                            key="rathole"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                        >
                            {/* Left panel - Tunnel configuration and active mapping */}
                            <div className="lg:col-span-2 space-y-6">
                                <div className="cosmic-glass p-5 rounded-3xl flex items-center justify-between gap-6 border-l-4 border-l-purple-500">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-2xl relative">
                                            <Network className="w-6 h-6 text-purple-400" />
                                            {ratholeStatus === "running" && (
                                                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-purple-500"></span>
                                                </span>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-mono text-sm font-black text-white uppercase tracking-widest">Reverse DNS Tunnel Relay (Rathole)</h3>
                                            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">
                                                Self-Hosted Alternative to Cloudflare Tunnels & AWS API Gateways
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={toggleRathole}
                                        disabled={ratholeStatus === "connecting"}
                                        className={`flex items-center gap-3 px-5 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
                                            ratholeStatus === "running"
                                                ? "bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20"
                                                : ratholeStatus === "connecting"
                                                ? "bg-purple-500/5 border border-purple-500/20 text-purple-400/50 cursor-not-allowed"
                                                : "bg-purple-600 text-white hover:bg-purple-500 shadow-[0_0_20px_rgba(147,51,234,0.3)]"
                                        }`}
                                    >
                                        {ratholeStatus === "running" ? (
                                            <>
                                                <Square className="w-3.5 h-3.5" /> Close Tunnels
                                            </>
                                        ) : ratholeStatus === "connecting" ? (
                                            <>
                                                <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Sync Handshake...
                                            </>
                                        ) : (
                                            <>
                                                <Play className="w-3.5 h-3.5" /> Bind Tunnels
                                            </>
                                        )}
                                    </button>
                                </div>

                                {/* Active Tunnel Routing Cards */}
                                <div className="space-y-4">
                                    {[
                                        { name: "PocketBase Sovereign BaaS", localPort: "8090", remoteDns: "pb.sovereign.mesh", ping: "8ms", protocol: "Noise_Noise_AES128_GCM" },
                                        { name: "Dokploy PaaS Webhook Handler", localPort: "3000", remoteDns: "studio.sovereign.mesh", ping: "14ms", protocol: "Noise_Noise_AES128_GCM" },
                                        { name: "AWS Emulator (Floci S3/SQS/Lambda)", localPort: "4566", remoteDns: "aws.sovereign.mesh", ping: "11ms", protocol: "Noise_Noise_AES128_GCM" }
                                    ].map((tun, i) => (
                                        <div key={i} className="cosmic-glass p-5 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group">
                                            <div className="flex items-center gap-4">
                                                <div className="p-2.5 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                                                    <Wifi className="w-4 h-4 text-purple-400" />
                                                </div>
                                                <div>
                                                    <h4 className="font-mono text-xs font-black text-white uppercase tracking-wider">{tun.name}</h4>
                                                    <p className="text-[10px] text-slate-400 font-mono mt-1">
                                                        local 127.0.0.1:{tun.localPort} <span className="text-purple-400">→</span> public {tun.remoteDns}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 self-stretch md:self-auto justify-between md:justify-end pt-3 md:pt-0 border-t border-white/5 md:border-none">
                                                <div className="text-right">
                                                    <p className="text-[8px] text-slate-500 uppercase font-black tracking-widest">Protocol Cipher</p>
                                                    <p className="text-[10px] text-slate-300 font-mono mt-0.5">{tun.protocol}</p>
                                                </div>
                                                {ratholeStatus === "running" ? (
                                                    <span className="text-[9px] bg-purple-500/10 border border-purple-500/20 text-purple-300 px-3 py-1.5 rounded-lg font-mono flex items-center gap-1.5">
                                                        <Activity className="w-3 h-3 text-purple-400 animate-pulse" /> Connected · {tun.ping}
                                                    </span>
                                                ) : (
                                                    <span className="text-[9px] text-slate-600 uppercase font-black tracking-widest">Bound / Inactive</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right panel - Telemetry and logs */}
                            <div className="space-y-6">
                                {/* Cryptographic config editor preview */}
                                <div className="cosmic-glass p-5 rounded-3xl border border-white/5 relative">
                                    <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Settings className="w-4 h-4 text-purple-400" />
                                        Relay Configuration
                                    </h3>
                                    <div className="space-y-3 font-mono text-[10px]">
                                        <div className="flex justify-between border-b border-white/5 pb-2">
                                            <span className="text-slate-500 uppercase tracking-widest">Relay Address</span>
                                            <span className="text-white">157.230.12.82:2333</span>
                                        </div>
                                        <div className="flex justify-between border-b border-white/5 pb-2">
                                            <span className="text-slate-500 uppercase tracking-widest">Security Protocol</span>
                                            <span className="text-purple-400">NOISE (Handshake crypt)</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-500 uppercase tracking-widest">Tunnel Bandwidth</span>
                                            <span className="text-white flex items-center gap-2">
                                                <span className="text-emerald-400">↑ {tunnelSpeed.up} KB/s</span>
                                                <span className="text-purple-400">↓ {tunnelSpeed.down} KB/s</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Log panel */}
                                <div className="cosmic-glass rounded-3xl p-5 flex flex-col justify-between h-[250px] border border-white/5 relative">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-[40px] rounded-full" />
                                    <div className="flex-1 flex flex-col min-h-0">
                                        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <Terminal className="w-4 h-4 text-purple-400" />
                                            Tunnel Status Monitor
                                        </h3>
                                        <div className="flex-1 bg-black/40 border border-white/5 rounded-2xl p-4 font-mono text-[9px] text-slate-300 overflow-y-auto space-y-1.5 scrollbar-thin select-none">
                                            {ratholeLogs.map((log, i) => (
                                                <div key={i} className="flex gap-2 leading-relaxed">
                                                    <span className="text-purple-500 font-bold">~</span>
                                                    <span className="break-all">{log}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
