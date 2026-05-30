import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Activity,
    Search,
    Play,
    CheckCircle2,
    XCircle,
    Clock,
    Terminal,
    Cpu,
    Layers,
    Globe,
    ChevronRight,
    Zap,
    RefreshCw,
    MoreHorizontal,
    Box,
    FastForward,
    X
} from "lucide-react";

interface Pipeline {
    id: string;
    branch: string;
    trigger: string;
    status: 'success' | 'failed' | 'running' | 'pending';
    duration: string;
    started: string;
    node: string;
    stages: {
        name: string;
        status: 'success' | 'failed' | 'running' | 'pending';
    }[];
}

const initialPipelines: Pipeline[] = [
    {
        id: "PIPE-881",
        branch: "main",
        trigger: "Merge: MR-42",
        status: "success",
        duration: "4m 12s",
        started: "1h ago",
        node: "SOV-INFRA-01",
        stages: [
            { name: "Build", status: "success" },
            { name: "Unit Tests", status: "success" },
            { name: "Sovereign Audit", status: "success" },
            { name: "Edge Deploy", status: "success" },
        ]
    },
    {
        id: "PIPE-882",
        branch: "feature/mesh-topo",
        trigger: "Push: Commit a2f1",
        status: "failed",
        duration: "1m 45s",
        started: "3h ago",
        node: "SOV-STAGE-09",
        stages: [
            { name: "Build", status: "success" },
            { name: "Unit Tests", status: "failed" },
            { name: "Sovereign Audit", status: "pending" },
            { name: "Edge Deploy", status: "pending" },
        ]
    },
    {
        id: "PIPE-883",
        branch: "security/vault-sync",
        trigger: "Push: Commit f90b",
        status: "running",
        duration: "1m 30s",
        started: "Just now",
        node: "SOV-INFRA-02",
        stages: [
            { name: "Build", status: "success" },
            { name: "Unit Tests", status: "running" },
            { name: "Sovereign Audit", status: "pending" },
            { name: "Edge Deploy", status: "pending" },
        ]
    }
];

export function Pipelines() {
    const [pipelines, setPipelines] = useState<Pipeline[]>(initialPipelines);
    const [selectedPipeline, setSelectedPipeline] = useState<Pipeline | null>(null);
    const [logs, setLogs] = useState<string[]>([]);

    useEffect(() => {
        if (selectedPipeline && selectedPipeline.status === 'running') {
            const timer = setInterval(() => {
                const newLog = `[${new Date().toLocaleTimeString()}] SYN-NODE: Transmitting payload segment ${Math.floor(Math.random() * 1000)} to ${selectedPipeline.node}...`;
                setLogs(prev => [...prev.slice(-15), newLog]);
            }, 2000);
            return () => clearInterval(timer);
        }
    }, [selectedPipeline]);

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden relative">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-space-black/40 backdrop-blur-xl">
                <div className="flex items-center gap-6">
                    <div>
                        <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                            <Activity className="w-5 h-5 text-sovereign-purple" />
                            Transit Pipelines
                        </h2>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Sovereign Build Stream · Mesh Sync</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Identify build vector..."
                            className="bg-space-black border border-glass-border rounded-xl pl-10 pr-4 py-2 text-xs focus:border-sovereign-purple/50 outline-none transition-all w-64 shadow-inner"
                        />
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                            const newPipe: Pipeline = {
                                id: `PIPE-${Math.floor(Math.random() * 1000)}`,
                                branch: "main",
                                trigger: "Manual Transit",
                                status: "running",
                                duration: "0s",
                                started: "Just now",
                                node: "SOV-INFRA-01",
                                stages: [
                                    { name: "Build", status: "running" },
                                    { name: "Unit Tests", status: "pending" },
                                    { name: "Sovereign Audit", status: "pending" },
                                    { name: "Edge Deploy", status: "pending" },
                                ]
                            };
                            setPipelines([newPipe, ...pipelines]);
                            setSelectedPipeline(newPipe);
                        }}
                        className="flex items-center gap-3 sovereign-gradient text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg shadow-sovereign-purple/20"
                    >
                        <Play className="w-4 h-4" />
                        Run Manual Build
                    </motion.button>
            </div>
        </div>

            {/* Pipeline List */ }
    <div className="flex-1 overflow-auto p-8 custom-scrollbar">
        <div className="space-y-6">
            {pipelines.map((pipe, i) => (
                <motion.div
                    key={pipe.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setSelectedPipeline(pipe)}
                    className="glass-surface p-6 rounded-[2rem] border border-glass-border hover:border-sovereign-purple/30 transition-all group cursor-pointer relative overflow-hidden bg-gradient-to-br from-white/5 to-transparent"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-5">
                            <div className={`p-4 rounded-2xl bg-black/40 border border-glass-border shadow-inner group-hover:scale-110 transition-transform ${pipe.status === 'success' ? 'text-sovereign-teal border-sovereign-teal/20' :
                                pipe.status === 'failed' ? 'text-red-500 border-red-500/20' :
                                    'text-sovereign-purple border-sovereign-purple/20'
                                }`}>
                                {pipe.status === 'running' ? <RefreshCw className="w-6 h-6 animate-spin" /> : <Box className="w-6 h-6" />}
                            </div>
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] font-mono font-black text-sovereign-purple">{pipe.id}</span>
                                    <h3 className="text-sm font-black uppercase tracking-[0.1em] text-foreground">{pipe.trigger}</h3>
                                </div>
                                <div className="flex items-center gap-3 mt-1 text-[9px] font-mono text-muted-foreground uppercase tracking-widest">
                                    <span>BRANCH: <span className="text-foreground">{pipe.branch}</span></span>
                                    <div className="w-1 h-1 rounded-full bg-glass-border" />
                                    <span>NODE: <span className="text-sovereign-purple font-black">{pipe.node}</span></span>
                                    <div className="w-1 h-1 rounded-full bg-glass-border" />
                                    <span>{pipe.started}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-1">
                                {pipe.stages.map((stage, j) => (
                                    <div key={j} className="flex items-center">
                                        <div
                                            title={stage.name}
                                            className={`w-3 h-3 rounded-full border ${stage.status === 'success' ? 'bg-sovereign-teal/20 border-sovereign-teal shadow-[0_0_8px_rgba(45,212,191,0.5)]' :
                                                stage.status === 'failed' ? 'bg-red-500/20 border-red-500' :
                                                    stage.status === 'running' ? 'bg-sovereign-purple/20 border-sovereign-purple animate-pulse' :
                                                        'bg-glass-border/20 border-glass-border'
                                                }`} />
                                        {j < pipe.stages.length - 1 && <div className="w-4 h-px bg-glass-border" />}
                                    </div>
                                ))}
                            </div>
                            <div className="text-right">
                                <div className="text-xs font-mono font-black text-foreground uppercase">{pipe.duration}</div>
                                <div className="text-[8px] font-mono text-muted-foreground uppercase tracking-widest mt-0.5">TRANSIT TIME</div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-muted-foreground scale-0 group-hover:scale-100 transition-all opacity-0 group-hover:opacity-100" />
                        </div>
                    </div>

                    <div className="absolute bottom-0 left-0 h-1 bg-glass-border/30 w-full overflow-hidden">
                        {pipe.status === 'running' && (
                            <motion.div
                                initial={{ x: '-100%' }}
                                animate={{ x: '100%' }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                className="h-full w-1/3 sovereign-gradient shadow-[0_0_10px_rgba(139,92,246,0.8)]"
                            />
                        )}
                    </div>
                </motion.div>
            ))}
        </div>
    </div>

    {/* Pipeline Detail Modal */ }
    <AnimatePresence>
        {selectedPipeline && (
            <div className="absolute inset-0 z-50 flex items-center justify-center p-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedPipeline(null)}
                    className="absolute inset-0 bg-black/80 backdrop-blur-md"
                />
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, x: 100 }}
                    animate={{ scale: 1, opacity: 1, x: 0 }}
                    exit={{ scale: 0.95, opacity: 0, x: 100 }}
                    className="relative w-full max-w-5xl h-full glass-surface rounded-[2.5rem] border border-glass-border shadow-2xl bg-space-black/60 flex flex-col overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-1 sovereign-gradient opacity-60" />

                    {/* Modal Header */}
                    <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-black/40">
                        <div className="flex items-center gap-6">
                            <div className="w-10 h-10 rounded-xl bg-sovereign-purple/10 flex items-center justify-center border border-sovereign-purple/20">
                                <Activity className="w-5 h-5 text-sovereign-purple" />
                            </div>
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-mono font-black text-sovereign-purple">{selectedPipeline.id}</span>
                                    <h3 className="text-sm font-black font-mono uppercase tracking-[0.2em]">{selectedPipeline.trigger}</h3>
                                </div>
                                <div className="flex items-center gap-3 mt-1">
                                    <span className="text-[9px] text-muted-foreground uppercase font-mono tracking-widest">SYN-NODE: {selectedPipeline.node} · PROTOCOL V5.2</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="px-5 py-2 border border-glass-border rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white/5 transition-all text-muted-foreground hover:text-foreground">Cancel Transit</button>
                            <button onClick={() => setSelectedPipeline(null)} className="p-2 text-muted-foreground hover:text-foreground">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Main Detail Area */}
                    <div className="flex-1 flex flex-col overflow-hidden">
                        {/* Visual Pipeline Graph */}
                        <div className="h-48 border-b border-glass-border bg-black/20 flex items-center justify-center px-12 relative">
                            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(139, 92, 246, 0.4) 1px, transparent 0)', backgroundSize: '24px 24px' }} />

                            <div className="flex items-center w-full max-w-3xl relative z-10">
                                {selectedPipeline.stages.map((stage, i) => (
                                    <div key={i} className="flex-1 flex items-center relative">
                                        <div className="flex flex-col items-center gap-3 relative">
                                            <motion.div
                                                animate={stage.status === 'running' ? { scale: [1, 1.2, 1], boxShadow: ['0 0 0px rgba(139, 92, 246, 0)', '0 0 15px rgba(139, 92, 246, 0.5)', '0 0 0px rgba(139, 92, 246, 0)'] } : {}}
                                                transition={{ repeat: Infinity, duration: 2 }}
                                                className={`w-10 h-10 rounded-2xl flex items-center justify-center border-2 bg-space-black relative z-20 ${stage.status === 'success' ? 'border-sovereign-teal text-sovereign-teal bg-sovereign-teal/5' :
                                                    stage.status === 'failed' ? 'border-red-500 text-red-500 bg-red-500/5' :
                                                        stage.status === 'running' ? 'border-sovereign-purple text-sovereign-purple bg-sovereign-purple/5' :
                                                            'border-glass-border text-muted-foreground/40'
                                                    }`}
                                            >
                                                {stage.status === 'success' ? <CheckCircle2 className="w-5 h-5" /> :
                                                    stage.status === 'failed' ? <XCircle className="w-5 h-5" /> :
                                                        stage.status === 'running' ? <Cpu className="w-5 h-5 animate-pulse" /> :
                                                            <Clock className="w-5 h-5" />}
                                            </motion.div>
                                            <span className={`text-[9px] font-black uppercase tracking-widest absolute -bottom-8 whitespace-nowrap ${stage.status === 'pending' ? 'text-muted-foreground/40' : 'text-foreground'}`}>{stage.name}</span>
                                        </div>
                                        {i < selectedPipeline.stages.length - 1 && (
                                            <div className="flex-1 h-0.5 relative mx-4">
                                                <div className="absolute inset-0 bg-glass-border/30" />
                                                {stage.status === 'success' && <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} className="absolute inset-0 bg-sovereign-teal shadow-[0_0_8px_rgba(45,212,191,0.5)]" />}
                                                {stage.status === 'running' && (
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: '60%' }}
                                                        className="absolute inset-0 bg-sovereign-purple shadow-[0_0_8px_rgba(139,92,246,0.5)]"
                                                    >
                                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-sovereign-purple shadow-[0_0_10px_rgba(139,92,246,1)]" />
                                                    </motion.div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Terminal Console */}
                        <div className="flex-1 flex bg-[#0d1117] relative">
                            <div className="absolute top-4 left-6 flex items-center gap-3 z-10">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-sovereign-teal/40" />
                                </div>
                                <div className="h-4 w-px bg-white/10 mx-2" />
                                <div className="flex items-center gap-2 text-[9px] font-mono text-muted-foreground uppercase tracking-widest">
                                    <Terminal className="w-3.5 h-3.5" /> SYN-NODE CONSOLE
                                </div>
                            </div>

                            <div className="flex-1 overflow-auto p-12 custom-scrollbar font-mono text-[11px] space-y-2">
                                <div className="text-sovereign-purple font-black opacity-80 mt-4 underline decoration-dashed underline-offset-4 mb-4">SOVEREIGN-TRANSIT LOGS V5.2 // NODE: {selectedPipeline.node}</div>

                                <div className="text-muted-foreground/40">[00:00:01] Mesh protocol handshake initialized...</div>
                                <div className="text-sovereign-teal">[00:00:02] SYNC: Sovereign Authority verified via AETHER-VAULT</div>
                                <div className="text-muted-foreground/60">[00:00:05] Pulling segment ${selectedPipeline.branch}...</div>
                                <div className="text-foreground">[00:00:12] Build sequence started: deno bundle src/mesh.ts</div>

                                {selectedPipeline.status === 'success' ? (
                                    <>
                                        <div className="text-sovereign-teal">[00:01:45] SYNC: Test protocols passed (412 tests successful)</div>
                                        <div className="text-sovereign-teal">[00:03:12] MESH: Deploying optimized bytecode to edge nodes...</div>
                                        <div className="text-sovereign-purple font-black mt-4 p-4 border border-sovereign-purple/30 bg-sovereign-purple/10 rounded-xl flex items-center gap-4">
                                            <CheckCircle2 className="w-6 h-6" />
                                            PIPELINE SUCCESSFUL. NODE SYNC COMPLETE IN {selectedPipeline.duration}.
                                        </div>
                                    </>
                                ) : selectedPipeline.status === 'failed' ? (
                                    <>
                                        <div className="text-sovereign-teal">[00:01:20] SYNC: Unit tests started...</div>
                                        <div className="text-red-500 font-black mt-4 p-4 border border-red-500/30 bg-red-500/10 rounded-xl flex items-center gap-4">
                                            <XCircle className="w-6 h-6" />
                                            TRANSIT INTERRUPTED: Test failed in meshTopology.ts:L42.
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        {logs.map((log, i) => (
                                            <div key={i} className="text-sovereign-purple/80 animate-in fade-in slide-in-from-left-2">{log}</div>
                                        ))}
                                        <div className="flex items-center gap-2 text-sovereign-purple animate-pulse mt-2">
                                            <span>{'>'}</span>
                                            <span className="w-2 h-4 bg-sovereign-purple" />
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Action Floating Buttons */}
                            <div className="absolute bottom-8 right-8 flex flex-col gap-3">
                                <button className="p-3 bg-white/5 border border-glass-border rounded-xl text-muted-foreground hover:text-sovereign-teal hover:border-sovereign-teal/30 backdrop-blur-md transition-all">
                                    <RefreshCw className="w-4 h-4" />
                                </button>
                                <button className="p-3 bg-white/5 border border-glass-border rounded-xl text-muted-foreground hover:text-foreground backdrop-blur-md transition-all">
                                    <FastForward className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        )}
    </AnimatePresence>

    {/* Footer Stats */ }
    <div className="h-10 border-t border-glass-border bg-space-black/80 backdrop-blur-md flex items-center px-8 justify-between text-[9px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
        <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 font-black"><div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse" /> Grid Pulse: Optimal</span>
            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-sovereign-purple shadow-[0_0_8px_rgba(139,92,246,0.5)]" /> 3 Pipelines in Transit</span>
        </div>
        <div className="flex items-center gap-4">
            <span className="opacity-40">Build Protocol V5.2</span>
            <div className="w-px h-4 bg-glass-border" />
            <button className="text-sovereign-purple font-black hover:text-foreground transition-all flex items-center gap-2 uppercase">
                Active Nodes: 12
            </button>
        </div>
    </div>
        </div >
    );
}
