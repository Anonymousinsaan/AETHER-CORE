import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Database,
    Shield,
    Puzzle,
    Key,
    RefreshCw,
    ChevronRight,
    Activity,
    Server,
    Network,
    Table as TableIcon,
    ArrowRightLeft,
    Layers,
    Cpu,
    Zap,
    Plus,
    Building2
} from "lucide-react";
import { useVault } from "../../../lib/VaultContext";
import { sovereignBackend } from "../../../lib/sovereignBackend";

export function DatabaseManager() {
    const { keys } = useVault();
    const [extensions, setExtensions] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'overview' | 'schema' | 'metrics'>('overview');
    const [bootstrapping, setBootstrapping] = useState(false);

    const handleBootstrap = async () => {
        setBootstrapping(true);
        try {
            const res = await sovereignBackend.bootstrapSchema();
            if (res.success) {
                alert(`Sovereign Schema Bootstrapped Successfully!\nCollections initialized: ${res.created.join(', ') || 'none (already seeded)'}`);
            }
        } catch (err: any) {
            alert(`Sovereign Database Bootstrapping failed: ${err.message || err}`);
        } finally {
            setBootstrapping(false);
        }
    };

    useEffect(() => {
        async function fetchInfo() {
            setIsLoading(true);
            try {
                // Fetch collections to show real local stats
                const tables = await sovereignBackend.listTables();
                console.log(`[PB] ${tables.length} collections found in local PocketBase.`);

                // Extensions remain static (PocketBase doesn't have pg_extensions)
                setExtensions([
                    { name: "pocketbase", version: "0.22", status: "Enabled", description: "Local BaaS — Auth, DB, Storage" },
                    { name: "dokploy",    version: "latest", status: "Enabled", description: "Local PaaS — Container Orchestration" },
                    { name: "rathole",    version: "0.5",  status: "Enabled", description: "Lightweight Tunnel / DNS Relay" },
                ]);
            } catch (err) {
                console.error("[PB] DatabaseManager fetch error:", err);
            } finally {
                setIsLoading(false);
            }
        }
        fetchInfo();
    }, [keys]);

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-space-black/40 backdrop-blur-xl">
                <div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1">
                        <span className="hover:text-sovereign-purple transition-colors cursor-pointer">Aether_Labs</span>
                        <span>/</span>
                        <span className="text-foreground">Sovereign_Mesh_Production</span>
                    </div>
                    <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                        <Database className="w-5 h-5 text-sovereign-purple" />
                        Mesh Core Intelligence
                    </h2>
                </div>

                <div className="flex items-center gap-4">
                    <button 
                        onClick={handleBootstrap}
                        disabled={bootstrapping}
                        className="flex items-center gap-3 px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-emerald-500/20 transition-all disabled:opacity-50"
                        title="Bootstrap Sovereign Schema"
                    >
                        <Zap className="w-4 h-4 text-emerald-400" />
                        {bootstrapping ? "Bootstrapping..." : "Bootstrap Schema"}
                    </button>
                    <button className="flex items-center gap-3 px-5 py-2.5 bg-sovereign-purple/10 border border-sovereign-purple/30 text-sovereign-purple rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-sovereign-purple/20 transition-all">
                        <Plus className="w-4 h-4" />
                        New Table
                    </button>
                    <div className="flex bg-space-black/40 p-1 rounded-xl border border-glass-border">
                        <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} label="Overview" />
                        <TabButton active={activeTab === 'schema'} onClick={() => setActiveTab('schema')} label="Schema Vis" />
                        <TabButton active={activeTab === 'metrics'} onClick={() => setActiveTab('metrics')} label="Metrics" />
                    </div>

                    <button className="p-2 glass-surface border border-glass-border rounded-lg hover:border-sovereign-purple/30 text-muted-foreground">
                        <RefreshCw className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-hidden relative">
                <AnimatePresence mode="wait">
                    {activeTab === 'overview' && (
                        <motion.div
                            key="overview"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="h-full overflow-auto p-8 custom-scrollbar grid grid-cols-12 gap-6"
                        >
                            {/* Left Column: Schema Stats */}
                            <div className="col-span-12 lg:col-span-4 space-y-6">
                                <div className="glass-surface p-6 rounded-2xl border border-glass-border bg-gradient-to-br from-sovereign-purple/5 to-transparent">
                                    <div className="flex items-center gap-3 mb-6 font-mono text-xs uppercase tracking-widest">
                                        <Activity className="w-4 h-4 text-sovereign-teal" />
                                        Runtime Status
                                    </div>
                                    <div className="space-y-4">
                                        <StatusItem label="Total Relations" value="156" />
                                        <StatusItem label="Active Mesh Links" value="24" />
                                        <StatusItem label="Query Latency" value="12ms" />
                                        <StatusItem label="Vault Capacity" value="4.2 GB" />
                                    </div>
                                </div>

                                <div className="glass-surface p-6 rounded-2xl border border-glass-border">
                                    <div className="flex items-center gap-3 mb-6 font-mono text-xs uppercase tracking-widest">
                                        <Shield className="w-4 h-4 text-sovereign-purple" />
                                        Identity Policies
                                    </div>
                                    <div className="space-y-3">
                                        {['service_operator', 'node_validator', 'mesh_identity', 'anon_probe'].map(role => (
                                            <div key={role} className="flex items-center justify-between p-3 bg-space-black/40 rounded-lg border border-glass-border/30 group hover:border-sovereign-purple/30 transition-colors cursor-pointer">
                                                <span className="text-xs font-mono">{role}</span>
                                                <ChevronRight className="w-3 h-3 text-muted-foreground group-hover:text-sovereign-purple" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Extensions Explorer */}
                            <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
                                <div className="glass-surface flex-1 rounded-2xl border border-glass-border flex flex-col overflow-hidden">
                                    <div className="p-6 border-b border-glass-border flex items-center justify-between bg-black/10">
                                        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                                            <Puzzle className="w-4 h-4 text-sovereign-purple" />
                                            Mesh Protocol Lab
                                        </div>
                                    </div>
                                    <div className="flex-1 overflow-auto p-6 space-y-4 custom-scrollbar">
                                        {extensions.map((ext, i) => (
                                            <motion.div
                                                key={ext.name}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                className="p-4 bg-space-black/30 rounded-xl border border-glass-border/50 hover:border-sovereign-purple/30 transition-all group flex items-center justify-between"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-lg bg-sovereign-purple/10 flex items-center justify-center border border-sovereign-purple/20">
                                                        <Zap className="w-5 h-5 text-sovereign-purple" />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-3 mb-0.5">
                                                            <span className="text-sm font-bold">{ext.name}</span>
                                                            <span className="text-[9px] px-1.5 py-0.5 bg-space-black border border-glass-border rounded font-mono">v{ext.version}</span>
                                                        </div>
                                                        <p className="text-[11px] text-muted-foreground leading-relaxed">{ext.description}</p>
                                                    </div>
                                                </div>
                                                <div className={`px-2 py-1 rounded-md text-[8px] font-bold uppercase tracking-widest ${ext.status === 'Enabled' ? 'bg-sovereign-teal/20 text-sovereign-teal border border-sovereign-teal/30' : 'bg-space-gray/50 text-muted-foreground border border-glass-border'}`}>
                                                    {ext.status}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'schema' && (
                        <motion.div
                            key="schema"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.02 }}
                            className="h-full p-8"
                        >
                            <div className="w-full h-full glass-surface rounded-3xl border border-glass-border overflow-hidden relative group">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

                                {/* Mock Schema Visualizer */}
                                <div className="absolute inset-0 flex items-center justify-center p-12 overflow-hidden">
                                    <div className="relative w-full h-full">
                                        <SchemaNode x="10%" y="20%" name="identity_pool" columns={["id", "mesh_key", "status"]} color="purple" />
                                        <SchemaNode x="45%" y="45%" name="mesh_nodes" columns={["id", "pool_id", "protocol"]} color="teal" />
                                        <SchemaNode x="80%" y="20%" name="node_metrics" columns={["id", "node_id", "latency"]} color="purple" />

                                        {/* Connections (SVG) */}
                                        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                                            <line x1="25%" y1="35%" x2="45%" y2="50%" stroke="currentColor" className="text-sovereign-purple" strokeWidth="2" strokeDasharray="5,5" />
                                            <line x1="70%" y1="50%" x2="80%" y2="35%" stroke="currentColor" className="text-sovereign-teal" strokeWidth="2" strokeDasharray="5,5" />
                                        </svg>
                                    </div>
                                </div>

                                <div className="absolute top-6 left-6 p-4 glass-surface border border-glass-border rounded-xl backdrop-blur-md">
                                    <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-sovereign-purple">
                                        <Network className="w-4 h-4" />
                                        Mesh Schema Graph
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'metrics' && (
                        <motion.div
                            key="metrics"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="h-full p-8 overflow-auto custom-scrollbar"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                <MetricCard icon={Cpu} label="Compute Load" value="42%" trend="+2.4%" color="purple" />
                                <MetricCard icon={Server} label="Memory Grid" value="1.8 GB" trend="-0.5%" color="teal" />
                                <MetricCard icon={Zap} label="IO Operations" value="14.2k/s" trend="+12.1%" color="purple" />
                                <MetricCard icon={Layers} label="Active Threads" value="128" trend="O" color="teal" />
                            </div>

                            <div className="glass-surface h-[300px] rounded-2xl border border-glass-border p-6 relative">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                                        <Activity className="w-4 h-4 text-sovereign-teal" />
                                        Throughput Intelligence
                                    </h3>
                                    <div className="flex items-center gap-4 text-[10px] font-mono text-muted-foreground">
                                        <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-sovereign-purple" /> Write</span>
                                        <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-sovereign-teal" /> Read</span>
                                    </div>
                                </div>
                                {/* Mock Chart */}
                                <div className="absolute bottom-6 left-6 right-6 h-40 flex items-end gap-1 px-4">
                                    {Array.from({ length: 40 }).map((_, i) => (
                                        <div key={i} className="flex-1 flex flex-col gap-1 items-center justify-end h-full">
                                            <div
                                                className="w-full bg-sovereign-purple/40 rounded-t-sm"
                                                style={{ height: `${20 + Math.random() * 40}%` }}
                                            />
                                            <div
                                                className="w-full bg-sovereign-teal/40 rounded-t-sm"
                                                style={{ height: `${10 + Math.random() * 30}%` }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

function TabButton({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
    return (
        <button
            onClick={onClick}
            className={`
                px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest transition-all
                ${active ? 'bg-sovereign-purple/10 text-sovereign-purple' : 'text-muted-foreground hover:text-foreground'}
            `}
        >
            {label}
        </button>
    );
}

function StatusItem({ label, value }: { label: string, value: string }) {
    return (
        <div className="flex items-center justify-between border-b border-glass-border/30 pb-3 h-10">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">{label}</span>
            <span className="text-sm font-mono text-foreground font-black">{value}</span>
        </div>
    );
}

function MetricCard({ icon: Icon, label, value, trend, color }: any) {
    return (
        <div className="glass-surface p-6 rounded-2xl border border-glass-border group hover:border-sovereign-purple/20 transition-all">
            <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-${color === 'purple' ? 'sovereign-purple' : 'sovereign-teal'}/10`}>
                    <Icon className={`w-5 h-5 text-${color === 'purple' ? 'sovereign-purple' : 'sovereign-teal'}`} />
                </div>
                {trend !== 'O' && (
                    <span className={`text-[10px] font-mono ${trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                        {trend}
                    </span>
                )}
            </div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono mb-1">{label}</div>
            <div className="text-xl font-mono text-foreground font-black">{value}</div>
        </div>
    );
}

function SchemaNode({ x, y, name, columns, color }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute glass-surface p-4 rounded-xl border border-glass-border min-w-[160px] shadow-2xl backdrop-blur-xl z-10"
            style={{ left: x, top: y }}
        >
            <div className={`flex items-center gap-2 mb-3 text-[10px] font-black uppercase tracking-widest ${color === 'teal' ? 'text-sovereign-teal' : 'text-sovereign-purple'}`}>
                <TableIcon className="w-3.5 h-3.5" />
                {name}
            </div>
            <div className="space-y-2">
                {columns.map((col: string) => (
                    <div key={col} className="flex items-center justify-between text-[10px] font-mono text-muted-foreground group">
                        <span className="group-hover:text-foreground transition-colors cursor-default">{col}</span>
                        <ArrowRightLeft className="w-2.5 h-2.5 opacity-0 group-hover:opacity-40 transition-opacity" />
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
