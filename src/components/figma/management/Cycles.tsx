import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    RotateCcw,
    Calendar,
    CheckCircle2,
    Clock,
    TrendingUp,
    AlertCircle,
    ChevronRight,
    Users,
    MoreHorizontal,
    Plus,
    X
} from "lucide-react";

interface Cycle {
    id: string;
    name: string;
    status: "Active" | "Completed" | "Upcoming";
    startDate: string;
    endDate: string;
    progress: number;
    issues: number;
    completed_issues: number;
}

const mockCycles: Cycle[] = [
    { id: "1", name: "Alpha Mesh Integration", status: "Active", startDate: "Mar 15", endDate: "Mar 30", progress: 65, issues: 24, completed_issues: 15 },
    { id: "2", name: "Sovereign UI Polish", status: "Completed", startDate: "Mar 01", endDate: "Mar 14", progress: 100, issues: 42, completed_issues: 42 },
    { id: "3", name: "Ship Orchestration Layer", status: "Upcoming", startDate: "Apr 01", endDate: "Apr 15", progress: 0, issues: 18, completed_issues: 0 },
];

export function Cycles() {
    const [cycles, setCycles] = useState<Cycle[]>(mockCycles);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newCycle, setNewCycle] = useState<Partial<Cycle>>({
        name: "",
        startDate: "",
        endDate: "",
        issues: 0
    });

    return (
        <div className="h-full flex flex-col bg-space-black/20 overflow-hidden">
            <div className="p-8 border-b border-glass-border bg-space-black/40 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-sovereign-purple/10 rounded-2xl border border-sovereign-purple/20 shadow-lg shadow-sovereign-purple/5">
                            <RotateCcw className="w-6 h-6 text-sovereign-purple" />
                        </div>
                        <div>
                            <h2 className="font-mono uppercase tracking-[0.2em] text-sm font-black text-white">Project Cycles</h2>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Iterative Sprints · Temporal Milestones</p>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="px-6 py-3 border border-glass-border rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white/5 transition-all"
                    >
                        Initiate New Cycle
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard label="Average Velocity" val="18.5 pts" icon={TrendingUp} color="text-sovereign-teal" />
                    <StatCard label="Active Sprint Health" val="Stable" icon={CheckCircle2} color="text-emerald-400" />
                    <StatCard label="Blockers Detected" val="3 Critical" icon={AlertCircle} color="text-red-400" />
                </div>
            </div>

            <div className="flex-1 overflow-auto p-8 space-y-8 custom-scrollbar">
                {/* Active Cycle Special View */}
                <div className="space-y-4">
                    <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest px-2">Active Cycle</span>
                    {cycles.filter(c => c.status === "Active").map(cycle => (
                        <div key={cycle.id} className="glass-surface border border-sovereign-purple/30 rounded-[2rem] p-8 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <RotateCcw className="w-24 h-24 text-sovereign-purple" />
                            </div>

                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">{cycle.name}</h3>
                                    <div className="flex items-center gap-4 text-[11px] font-mono text-muted-foreground uppercase tracking-widest">
                                        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {cycle.startDate} - {cycle.endDate}</span>
                                        <span className="w-1 h-1 rounded-full bg-slate-700" />
                                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 5 Days Remaining</span>
                                    </div>
                                </div>

                                <div className="flex-1 max-w-sm space-y-4">
                                    <div className="flex justify-between items-end mb-1">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Completion Protocol</span>
                                        <span className="text-sm font-black text-sovereign-purple tracking-widest">{cycle.progress}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${cycle.progress}%` }}
                                            className="h-full bg-gradient-to-r from-sovereign-purple to-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.6)]"
                                        />
                                    </div>
                                    <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
                                        <span>{cycle.completed_issues} SOLVED</span>
                                        <span>{cycle.issues} TOTAL</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="w-10 h-10 rounded-xl bg-slate-800 border-2 border-space-black flex items-center justify-center overflow-hidden">
                                                <Users className="w-4 h-4 text-slate-500" />
                                            </div>
                                        ))}
                                    </div>
                                    <button className="p-4 bg-sovereign-purple/10 border border-sovereign-purple/30 rounded-2xl hover:bg-sovereign-purple/20 transition-all text-sovereign-purple">
                                        <ChevronRight className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Cycle Registry */}
                <div className="space-y-4">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Cycle Registry</span>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {cycles.filter(c => c.status !== "Active").map(cycle => (
                            <div key={cycle.id} className="glass-surface border border-glass-border hover:border-white/20 p-6 rounded-2xl flex items-center justify-between group transition-all">
                                <div className="flex items-center gap-4">
                                    <div className={`p-4 rounded-xl bg-white/5 border border-glass-border ${cycle.status === "Completed" ? "text-emerald-400" : "text-slate-500"}`}>
                                        {cycle.status === "Completed" ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <h4 className="font-black text-white text-xs uppercase tracking-widest group-hover:text-sovereign-purple transition-colors">{cycle.name}</h4>
                                        <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest mt-1">{cycle.startDate} - {cycle.endDate} · {cycle.issues} Issues</p>
                                    </div>
                                </div>
                                <button className="p-2 text-slate-600 hover:text-white transition-colors">
                                    <MoreHorizontal className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Create Cycle Modal */}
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
                                    <RotateCcw className="w-5 h-5 text-sovereign-purple" />
                                    Initiate Cycle
                                </h3>
                                <button onClick={() => setIsCreateModalOpen(false)} className="p-2 text-muted-foreground hover:text-white"><X className="w-6 h-6" /></button>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Cycle Identity</label>
                                    <input
                                        autoFocus
                                        type="text"
                                        value={newCycle.name}
                                        onChange={(e) => setNewCycle({ ...newCycle, name: e.target.value })}
                                        placeholder="e.g. Mesh Optimization Phase 1"
                                        className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Activation Date</label>
                                        <input
                                            type="text"
                                            value={newCycle.startDate}
                                            onChange={(e) => setNewCycle({ ...newCycle, startDate: e.target.value })}
                                            placeholder="e.g. Apr 15"
                                            className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Termination Date</label>
                                        <input
                                            type="text"
                                            value={newCycle.endDate}
                                            onChange={(e) => setNewCycle({ ...newCycle, endDate: e.target.value })}
                                            placeholder="e.g. Apr 30"
                                            className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono"
                                        />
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
                                        const id = `${cycles.length + 1}`;
                                        setCycles([...cycles, { ...newCycle as Cycle, id, status: 'Upcoming', progress: 0, completed_issues: 0, issues: 0 }]);
                                        setIsCreateModalOpen(false);
                                        setNewCycle({ name: "", startDate: "", endDate: "", issues: 0 });
                                    }}
                                    className="flex-1 py-4 sovereign-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-sovereign-purple/20 transition-all"
                                >Initiate</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function StatCard({ label, val, icon: Icon, color }: any) {
    return (
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-glass-border flex items-center gap-4">
            <div className={`p-2.5 rounded-xl bg-white/5 ${color}`}>
                <Icon className="w-4 h-4" />
            </div>
            <div>
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block mb-1">{label}</span>
                <span className="text-sm font-black text-white tracking-widest">{val}</span>
            </div>
        </div>
    );
}
