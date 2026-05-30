import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Library,
    Blocks,
    Clock,
    CheckCircle2,
    Activity,
    MoreHorizontal,
    Plus,
    User,
    ArrowUpRight,
    X
} from "lucide-react";

interface Module {
    id: string;
    name: string;
    description: string;
    status: "Planning" | "In-Progress" | "Finalizing" | "Stable";
    lead: string;
    completion: number;
    issue_count: number;
}

const mockModules: Module[] = [
    { id: "MOD-01", name: "Core Mesh Protocol", description: "Node-to-node replication and handshake logic", status: "Stable", lead: "Alpha", completion: 100, issue_count: 124 },
    { id: "MOD-02", name: "Vault Middleware", description: "Standardized credential management layer", status: "In-Progress", lead: "Omega", completion: 74, issue_count: 32 },
    { id: "MOD-03", name: "Sovereign UI Shell", description: "Universal glassmorphic design system", status: "Finalizing", lead: "Vesper", completion: 92, issue_count: 56 },
    { id: "MOD-04", name: "Inference Engine", description: "Local model execution and optimization", status: "Planning", lead: "Alpha", completion: 15, issue_count: 8 },
];

export function ModulesRegistry() {
    const [modules, setModules] = useState<Module[]>(mockModules);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newModule, setNewModule] = useState<Partial<Module>>({
        name: "",
        description: "",
        lead: "Alpha",
        status: "Planning"
    });

    return (
        <div className="h-full flex flex-col bg-space-black/20 overflow-hidden">
            <div className="p-8 border-b border-glass-border bg-space-black/40 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-sovereign-teal/10 rounded-2xl border border-sovereign-teal/20 shadow-lg shadow-sovereign-teal/5">
                            <Library className="w-6 h-6 text-sovereign-teal" />
                        </div>
                        <div>
                            <h2 className="font-mono uppercase tracking-[0.2em] text-sm font-black text-white">Module Registry</h2>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Functional Decomposition · Architectural Nodes</p>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="px-6 py-3 sovereign-gradient text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-sovereign-teal/20 flex items-center gap-3"
                    >
                        <Plus className="w-4 h-4" />
                        Define Module
                    </button>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex bg-space-black/40 p-1 rounded-xl border border-glass-border group focus-within:border-sovereign-teal/50 transition-all">
                        <div className="p-2 text-slate-500"><Blocks className="w-4 h-4" /></div>
                        <input
                            type="text"
                            placeholder="Find Module..."
                            className="bg-transparent border-none outline-none text-xs text-white p-2 min-w-[300px]"
                        />
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-auto p-8 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {modules.map((mod) => (
                        <motion.div
                            key={mod.id}
                            whileHover={{ y: -5, borderColor: 'rgba(45, 212, 191, 0.4)' }}
                            className="glass-surface border border-glass-border p-6 rounded-3xl group transition-all duration-300 flex flex-col justify-between"
                        >
                            <div className="space-y-4">
                                <div className="flex items-start justify-between">
                                    <div className={`p-3 rounded-2xl bg-white/5 border border-glass-border ${mod.status === "Stable" ? "text-emerald-400" :
                                        mod.status === "In-Progress" ? "text-sovereign-teal" :
                                            "text-purple-400"
                                        }`}>
                                        <Blocks className="w-6 h-6" />
                                    </div>
                                    <button className="p-2 text-slate-600 hover:text-white transition-colors">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="text-sm font-black text-white uppercase tracking-widest">{mod.name}</h3>
                                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <p className="text-[10px] text-slate-500 font-mono uppercase tracking-tight line-clamp-2 leading-relaxed">
                                        {mod.description}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 space-y-4">
                                <div className="flex justify-between items-end">
                                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{mod.status}</span>
                                    <span className="text-xs font-black text-white tracking-widest">{mod.completion}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${mod.completion}%` }}
                                        className={`h-full ${mod.status === "Stable" ? "bg-emerald-500" : "bg-sovereign-teal"
                                            } shadow-[0_0_10px_rgba(45,212,191,0.4)]`}
                                    />
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-glass-border/30">
                                    <div className="flex items-center gap-2">
                                        <div className="w-7 h-7 rounded-xl bg-white/5 border border-glass-border flex items-center justify-center">
                                            <User className="w-3.5 h-3.5 text-slate-500" />
                                        </div>
                                        <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">{mod.lead}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[9px] font-mono text-slate-600 uppercase tracking-tighter">
                                        <Activity className="w-3 h-3" />
                                        {mod.issue_count} ISSUES
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Create Module Modal */}
            <AnimatePresence>
                {isCreateModalOpen && (
                    <div className="absolute inset-0 z-[100] flex items-center justify-center p-8 bg-black/80 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="w-full max-w-lg glass-surface p-10 rounded-[3rem] border border-glass-border shadow-2xl relative bg-space-black/60"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-sm font-black font-mono uppercase tracking-[0.2em] flex items-center gap-3">
                                    <Library className="w-5 h-5 text-sovereign-teal" />
                                    Define Architectural Node
                                </h3>
                                <button onClick={() => setIsCreateModalOpen(false)} className="p-2 text-muted-foreground hover:text-white"><X className="w-6 h-6" /></button>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Module Identity</label>
                                    <input
                                        autoFocus
                                        type="text"
                                        value={newModule.name}
                                        onChange={(e) => setNewModule({ ...newModule, name: e.target.value })}
                                        placeholder="e.g. Distributed Ledger Sync"
                                        className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-teal/50 transition-all text-xs font-mono font-bold"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Operations Directive</label>
                                    <textarea
                                        value={newModule.description}
                                        onChange={(e) => setNewModule({ ...newModule, description: e.target.value })}
                                        placeholder="Brief architectural overview..."
                                        className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-teal/50 transition-all text-xs font-mono h-24 resize-none"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Primary Lead</label>
                                        <input
                                            type="text"
                                            value={newModule.lead}
                                            onChange={(e) => setNewModule({ ...newModule, lead: e.target.value })}
                                            className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-teal/50 transition-all text-xs font-mono"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Activation Tier</label>
                                        <select
                                            value={newModule.status}
                                            onChange={(e) => setNewModule({ ...newModule, status: e.target.value as any })}
                                            className="w-full bg-space-black/80 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-teal/50 transition-all text-xs font-mono appearance-none"
                                        >
                                            {["Planning", "In-Progress", "Finalizing", "Stable"].map(s => <option key={s} className="bg-space-black" value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 mt-10">
                                <button
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="flex-1 py-4 border border-glass-border rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:bg-white/5 transition-colors"
                                >Abort</button>
                                <button
                                    onClick={() => {
                                        const id = `MOD-${100 + modules.length + 1}`;
                                        setModules([...modules, { ...newModule as Module, id, completion: 0, issue_count: 0 }]);
                                        setIsCreateModalOpen(false);
                                        setNewModule({ name: "", description: "", lead: "Alpha", status: "Planning" });
                                    }}
                                    className="flex-1 py-4 sovereign-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-sovereign-teal/20 transition-all"
                                >Define</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="h-10 glass-surface border-t border-glass-border flex items-center justify-between px-8 text-[9px] font-mono text-slate-600 uppercase tracking-widest">
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2 font-black"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> 1 Stable Module</span>
                    <span className="flex items-center gap-2 font-black"><Clock className="w-3 h-3 text-sovereign-teal" /> 3 Evolving Modules</span>
                </div>
            </div>
        </div>
    );
}
