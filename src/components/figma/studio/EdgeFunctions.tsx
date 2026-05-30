import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Zap,
    Play,
    Activity,
    Terminal as TerminalIcon,
    Plus,
    X,
    Save,
    Cpu,
    Layers,
    Globe,
    ChevronRight,
    Search,
    Code,
    Command,
    BarChart3,
    Link,
    Settings,
    History as HistoryIcon
} from "lucide-react";
import Editor from "@monaco-editor/react";
import { useVault } from "../../../lib/VaultContext";

export function EdgeFunctions() {
    const { keys } = useVault();
    const [functions, setFunctions] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedFunction, setSelectedFunction] = useState<any | null>(null);
    const [logs, setLogs] = useState<string[]>([]);
    const [isDeploying, setIsDeploying] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newFunctionName, setNewFunctionName] = useState("");
    const [activeEditorTab, setActiveEditorTab] = useState<'code' | 'metrics' | 'logs'>('code');

    useEffect(() => {
        async function fetchFunctions() {
            if (!keys.supabaseUrl || !keys.supabaseAnonKey) return;
            try {
                // Mock active functions for Sovereign experience
                setFunctions([
                    {
                        name: "process-mesh-data",
                        status: "Active",
                        version: "1.2.4",
                        last_deployed: "2h ago",
                        invocation_count: 1420,
                        code: `// Sovereign Edge Function: Mesh Processor\n\nexport default async function (req: Request) {\n  const { data } = await req.json();\n  console.log("Ingesting mesh segment:", data.id);\n  \n  return new Response(\n    JSON.stringify({ status: "processed", nodeId: "SOV-99" }),\n    { headers: { "Content-Type": "application/json" } }\n  );\n}`
                    },
                    {
                        name: "identity-verifier",
                        status: "Active",
                        version: "0.9.1",
                        last_deployed: "Yesterday",
                        invocation_count: 850,
                        code: `// Sovereign Edge Function: Identity Verifier\n\nexport default async function (req: Request) {\n  const identity = req.headers.get("X-Sovereign-ID");\n  if (!identity) return new Response("Unauthorized", { status: 401 });\n  \n  return new Response("Identity Verified");\n}`
                    },
                    {
                        name: "grid-optimizer",
                        status: "Idle",
                        version: "2.0.0",
                        last_deployed: "3 days ago",
                        invocation_count: 12,
                        code: `// Sovereign Edge Function: Grid Optimizer\n\nexport default async function (req: Request) {\n  console.log("Optimizing mesh grid...");\n  return new Response("Optimization Complete");\n}`
                    },
                ]);
            } catch (err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        }
        fetchFunctions();
    }, [keys]);

    const handleCreateFunction = () => {
        if (!newFunctionName) return;
        const newFn = {
            name: newFunctionName.toLowerCase().replace(/\s+/g, '-'),
            status: "Idle",
            version: "1.0.0",
            last_deployed: "Pending",
            invocation_count: 0,
            code: `// Sovereign Edge Function: ${newFunctionName}\n\nexport default async function (req: Request) {\n  return new Response("Success");\n}`
        };
        setFunctions([newFn, ...functions]);
        setNewFunctionName("");
        setIsCreateModalOpen(false);
        setSelectedFunction(newFn);
    };

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden relative">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-space-black/40 backdrop-blur-xl">
                <div className="flex items-center gap-6">
                    <div>
                        <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                            <Zap className="w-5 h-5 text-sovereign-purple" />
                            Edge Grid Runtime
                        </h2>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Deno Sovereign Engine · Serverless Infrastructure</p>
                    </div>

                    <div className="h-8 w-px bg-glass-border mx-2" />

                    <div className="flex bg-space-black/40 p-1 rounded-xl border border-glass-border">
                        <button className="px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest bg-sovereign-purple/10 text-foreground border border-sovereign-purple/20">Functions</button>
                        <button className="px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-all">Shared Modules</button>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search functions..."
                            className="bg-space-black border border-glass-border rounded-xl pl-10 pr-4 py-2 text-xs focus:border-sovereign-purple/50 outline-none transition-all w-64 shadow-inner"
                        />
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsCreateModalOpen(true)}
                        className="flex items-center gap-3 sovereign-gradient text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg shadow-sovereign-purple/20"
                    >
                        <Plus className="w-4 h-4" />
                        Create Function
                    </motion.button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-auto p-8 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {functions.map((fn, i) => (
                        <motion.div
                            key={fn.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            onClick={() => setSelectedFunction(fn)}
                            className="glass-surface p-6 rounded-[2rem] border border-glass-border hover:border-sovereign-purple/40 transition-all group relative overflow-hidden cursor-pointer bg-gradient-to-br from-white/5 to-transparent"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Code className="w-16 h-16 text-sovereign-purple" />
                            </div>

                            <div className="flex items-start justify-between mb-8">
                                <div className="p-4 bg-sovereign-purple/10 rounded-2xl border border-sovereign-purple/20 shadow-inner group-hover:scale-110 transition-transform">
                                    <TerminalIcon className="w-6 h-6 text-sovereign-purple" />
                                </div>
                                <div className={`px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] ${fn.status === 'Active' ? 'bg-sovereign-teal/20 text-sovereign-teal border border-sovereign-teal/30' : 'bg-space-gray/50 text-muted-foreground border border-glass-border'}`}>
                                    {fn.status}
                                </div>
                            </div>

                            <h3 className="text-sm font-black uppercase tracking-[0.1em] mb-1">{fn.name}</h3>
                            <div className="text-[9px] text-muted-foreground font-mono mb-8 opacity-60">SOVEREIGN V{fn.version}</div>

                            <div className="grid grid-cols-2 gap-6 border-t border-glass-border/30 pt-6">
                                <div className="space-y-1">
                                    <span className="text-[8px] text-muted-foreground uppercase tracking-[0.2em] font-black block">Invocations</span>
                                    <span className="text-xs font-mono text-foreground font-black">{fn.invocation_count.toLocaleString()}</span>
                                </div>
                                <div className="space-y-1 text-right">
                                    <span className="text-[8px] text-muted-foreground uppercase tracking-[0.2em] font-black block">Last Mesh Sync</span>
                                    <span className="text-xs font-mono text-foreground font-black">{fn.last_deployed}</span>
                                </div>
                            </div>

                            <div className="mt-8 pt-4 border-t border-glass-border/10 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                                <button className="text-[10px] font-black uppercase tracking-widest text-sovereign-purple flex items-center gap-2 hover:underline">
                                    <Activity className="w-3.5 h-3.5" /> Analyze Logs
                                </button>
                                <button className="text-[10px] font-black uppercase tracking-widest text-sovereign-teal flex items-center gap-2 hover:underline">
                                    <Play className="w-3.5 h-3.5" /> Execute
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Code Editor Modal Overlay */}
            <AnimatePresence>
                {selectedFunction && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center p-12">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => !isDeploying && setSelectedFunction(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 30 }}
                            className="relative w-full max-w-6xl h-full glass-surface rounded-[2.5rem] border border-glass-border shadow-2xl bg-space-black/60 flex flex-col overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 sovereign-gradient opacity-60" />

                            {/* Editor Header */}
                            <div className="h-16 border-b border-glass-border flex items-center justify-between px-8 bg-black/40">
                                <div className="flex items-center gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-sovereign-purple/10 flex items-center justify-center border border-sovereign-purple/20">
                                        <Code className="w-4 h-4 text-sovereign-purple" />
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-black font-mono uppercase tracking-[0.2em]">{selectedFunction.name}</h3>
                                        <p className="text-[9px] text-muted-foreground uppercase font-mono tracking-widest">Sovereign Runtime Segment</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex bg-space-black/60 p-1 rounded-xl border border-glass-border mr-2 font-mono">
                                        <button
                                            onClick={() => setActiveEditorTab('code')}
                                            className={`px-4 py-1.5 rounded-lg text-[9px] uppercase tracking-widest transition-all ${activeEditorTab === 'code' ? 'bg-sovereign-purple/10 text-foreground border border-sovereign-purple/20' : 'text-muted-foreground hover:text-foreground'}`}
                                        >Code</button>
                                        <button
                                            onClick={() => setActiveEditorTab('metrics')}
                                            className={`px-4 py-1.5 rounded-lg text-[9px] uppercase tracking-widest transition-all ${activeEditorTab === 'metrics' ? 'bg-sovereign-purple/10 text-foreground border border-sovereign-purple/20' : 'text-muted-foreground hover:text-foreground'}`}
                                        >Metrics</button>
                                        <button
                                            onClick={() => setActiveEditorTab('logs')}
                                            className={`px-4 py-1.5 rounded-lg text-[9px] uppercase tracking-widest transition-all ${activeEditorTab === 'logs' ? 'bg-sovereign-purple/10 text-foreground border border-sovereign-purple/20' : 'text-muted-foreground hover:text-foreground'}`}
                                        >Logs</button>
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => {
                                            if (activeEditorTab === 'code') {
                                                setIsDeploying(true);
                                                setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Redeploying Sovereign Segment...`]);
                                                setTimeout(() => setIsDeploying(false), 2000);
                                            }
                                        }}
                                        disabled={isDeploying}
                                        className={`flex items-center gap-2 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg transition-all ${isDeploying
                                            ? 'bg-glass-border text-muted-foreground'
                                            : 'sovereign-gradient text-white shadow-sovereign-purple/20'
                                            }`}
                                    >
                                        <Zap className={`w-3.5 h-3.5 ${isDeploying ? 'animate-pulse' : ''}`} />
                                        {isDeploying ? 'Transmitting...' : 'Deploy to Mesh'}
                                    </motion.button>
                                    <button
                                        disabled={isDeploying}
                                        onClick={() => setSelectedFunction(null)}
                                        className="p-2 text-muted-foreground hover:text-foreground disabled:opacity-30"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Editor and Side Content */}
                            <div className="flex-1 flex overflow-hidden">
                                <div className="flex-1 relative bg-black/20">
                                    {activeEditorTab === 'code' ? (
                                        <Editor
                                            height="100%"
                                            defaultLanguage="typescript"
                                            theme="vs-dark"
                                            value={selectedFunction.code}
                                            options={{
                                                minimap: { enabled: false },
                                                fontSize: 13,
                                                fontFamily: 'JetBrains Mono, Menlo, Monaco, Courier New, monospace',
                                                padding: { top: 20 },
                                                scrollBeyondLastLine: false,
                                                smoothScrolling: true,
                                            }}
                                            loading={<div className="h-full flex items-center justify-center opacity-20"><Zap className="w-12 h-12 animate-pulse" /></div>}
                                        />
                                    ) : activeEditorTab === 'metrics' ? (
                                        <div className="h-full p-12 overflow-auto custom-scrollbar space-y-8 bg-space-black/40">
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                                <MetricCard label="CPU Logic" value="12%" trend="+2%" icon={<Cpu className="w-4 h-4" />} />
                                                <MetricCard label="Mesh Delay" value="45ms" trend="-5ms" icon={<Globe className="w-4 h-4 text-sovereign-teal" />} />
                                                <MetricCard label="Node Memory" value="128MB" trend="Stable" icon={<Layers className="w-4 h-4 text-sovereign-purple" />} />
                                                <MetricCard label="Handshakes" value={selectedFunction.invocation_count} trend="+12" icon={<Activity className="w-4 h-4 text-orange-400" />} />
                                            </div>

                                            <div className="glass-surface p-8 rounded-3xl border border-glass-border">
                                                <div className="flex items-center justify-between mb-8">
                                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground flex items-center gap-2">
                                                        <BarChart3 className="w-4 h-4 text-sovereign-purple" />
                                                        Throughput Analytics
                                                    </h4>
                                                    <div className="flex gap-2">
                                                        {['1h', '24h', '7d'].map(p => <button key={p} className="px-3 py-1 bg-white/5 border border-glass-border rounded-lg text-[8px] uppercase font-mono">{p}</button>)}
                                                    </div>
                                                </div>
                                                <div className="h-64 w-full flex items-end gap-1 px-4">
                                                    {Array.from({ length: 48 }).map((_, i) => (
                                                        <div
                                                            key={i}
                                                            className="flex-1 bg-sovereign-purple/30 hover:bg-sovereign-purple transition-all rounded-t-sm"
                                                            style={{ height: `${Math.random() * 80 + 20}%` }}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="h-full p-8 font-mono text-[11px] space-y-2 bg-black/60 overflow-auto custom-scrollbar">
                                            {logs.map((log, i) => (
                                                <div key={i} className="text-muted-foreground"><span className="text-sovereign-teal opacity-50">{`>> `}</span>{log}</div>
                                            ))}
                                            {logs.length === 0 && <div className="h-full flex items-center justify-center opacity-10 uppercase tracking-widest text-xs">No execution telemetry</div>}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Editor Footer */}
                            <div className="h-10 border-t border-glass-border bg-black/60 px-8 flex items-center justify-between text-[9px] font-mono text-muted-foreground uppercase tracking-widest">
                                <div className="flex items-center gap-6">
                                    <span className="text-sovereign-teal">Node: SOV-EDGE-09</span>
                                    <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-sovereign-teal" /> 100ms Handshake</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span>UTF-8</span>
                                    <span>TypeScript 5.0</span>
                                    <div className="w-px h-3 bg-glass-border" />
                                    <span className="text-foreground">L 12, C 45</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Create Function Modal */}
            <AnimatePresence>
                {isCreateModalOpen && (
                    <div className="absolute inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="w-full max-w-md glass-surface p-8 rounded-[2.5rem] border border-glass-border shadow-2xl relative"
                        >
                            <div className="flex items-center gap-3 mb-8 text-sovereign-purple">
                                <Zap className="w-6 h-6" />
                                <h3 className="text-sm font-mono uppercase tracking-[0.22em] font-black">Runtime Synthesis</h3>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Function Protocol ID</label>
                                    <input
                                        autoFocus
                                        type="text"
                                        value={newFunctionName}
                                        onChange={(e) => setNewFunctionName(e.target.value)}
                                        placeholder="e.g. data-stream-handler"
                                        className="w-full bg-space-black/50 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple transition-all text-xs font-mono"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-4 mt-10">
                                <button
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="flex-1 py-3 text-[10px] uppercase tracking-widest font-mono text-muted-foreground hover:text-foreground"
                                >
                                    Abort
                                </button>
                                <button
                                    onClick={handleCreateFunction}
                                    className="flex-1 py-3 bg-sovereign-purple/20 border border-sovereign-purple/40 text-sovereign-purple rounded-xl text-[10px] uppercase tracking-[0.2em] font-black hover:bg-sovereign-purple/30 transition-all"
                                >
                                    Bootstrap
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
            {/* Footer Stats */}
            <div className="h-12 border-t border-glass-border bg-space-black/80 backdrop-blur-md flex items-center px-8 justify-between text-[9px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2 font-black"><div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.6)]" /> Runtime Status: Optimal</span>
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-sovereign-purple" /> {functions.length} Core Functions Discovery</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="opacity-40">Mesh v5.2.0-Alpha</span>
                    <div className="w-px h-4 bg-glass-border" />
                    <button className="text-sovereign-purple font-black hover:text-foreground transition-all flex items-center gap-2 uppercase">
                        <Cpu className="w-3.5 h-3.5" /> Initialize Debugger
                    </button>
                </div>
            </div>
        </div>
    );
}

function MetricCard({ label, value, trend, icon }: any) {
    return (
        <div className="glass-surface p-6 rounded-2xl border border-glass-border flex flex-col gap-3 relative overflow-hidden group">
            <div className="p-3 bg-white/5 border border-glass-border rounded-xl w-fit group-hover:bg-sovereign-purple/10 transition-all">
                {icon}
            </div>
            <div className="flex flex-col">
                <span className="text-[9px] text-muted-foreground uppercase tracking-widest font-mono mb-1">{label}</span>
                <span className="text-lg font-black font-mono text-foreground">{value}</span>
            </div>
            <div className={`mt-2 text-[8px] font-black uppercase tracking-widest ${trend.includes('+') ? 'text-red-400' : trend.includes('-') ? 'text-sovereign-teal' : 'text-muted-foreground'}`}>
                {trend}
            </div>
        </div>
    );
}
