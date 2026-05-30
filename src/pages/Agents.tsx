import { Bot, Cpu, Terminal, Activity, Zap, Play, Square, RefreshCcw } from "lucide-react";
import { motion } from "framer-motion";
import { AetherAssistant } from "../components/figma/AetherAssistant";

export function Agents() {
    const agents = [
        { name: "RefactorGhost-01", task: "Optimizing Rayon Backend", status: "Active", type: "Core", load: 78 },
        { name: "DocGenie", task: "Building API Wiki", status: "Active", type: "Utility", load: 42 },
        { name: "SovereignShield", task: "Penetration Testing", status: "Idle", type: "Security", load: 0 },
        { name: "CodeJanitor", task: "Garbage Collection", status: "Active", type: "Cleanup", load: 15 },
    ];

    return (
        <div className="flex flex-col h-full space-y-8 animate-in fade-in duration-700 pb-20">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black text-white uppercase tracking-tighter">Agent Network</h1>
                    <p className="text-slate-500 font-medium uppercase tracking-[0.2em] text-xs mt-2">Distributed Cognitive Processing Grid</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="cosmic-button-outline">
                        Deploy New Instance
                    </button>
                    <button className="cosmic-button">
                        Maximize Throughput
                    </button>
                </div>
            </div>

            {/* Matrix Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "Active Nodes", val: "14 / 20", icon: Bot },
                    { label: "Aggregate Load", val: "34.2%", icon: Activity },
                    { label: "Mesh Velocity", val: "940 op/s", icon: Zap },
                    { label: "Uptime", val: "99.99%", icon: RefreshCcw },
                ].map((stat, i) => (
                    <div key={i} className="cosmic-glass p-6 rounded-2xl flex flex-col justify-between aspect-video relative overflow-hidden group">
                        <div className="absolute inset-0 bg-purple-500/[0.03] group-hover:bg-purple-500/[0.08] transition-colors" />
                        <stat.icon className="w-5 h-5 text-purple-400 relative z-10" />
                        <div className="relative z-10">
                            <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest">{stat.label}</p>
                            <h3 className="text-2xl font-black text-white mt-1">{stat.val}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Agent Grid */}
            <div className="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-8 min-h-0">
                <div className="cosmic-glass rounded-3xl overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-purple-400/20 bg-purple-500/5 flex items-center justify-between">
                        <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Process Monitor</span>
                        <div className="flex gap-2 text-[10px] font-bold text-purple-300 uppercase">
                            <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
                            <span>Grid Synchronized</span>
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                        {agents.map((agent, i) => (
                            <motion.div
                                key={agent.name}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between group hover:border-purple-400/40 glow-hover"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-400/20 flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all duration-300">
                                        {agent.type === "Core" ? <Cpu className="w-5 h-5 text-purple-400" /> : <Bot className="w-5 h-5 text-purple-400" />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-xs font-black text-white uppercase tracking-widest">{agent.name}</h3>
                                            <span className="px-1.5 py-0.5 rounded bg-purple-500/10 text-[8px] font-black text-purple-300 uppercase tracking-tighter">{agent.type}</span>
                                        </div>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-1">{agent.task}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8">
                                    <div className="hidden md:flex flex-col items-end gap-1.5 w-24">
                                        <div className="flex justify-between w-full text-[8px] font-black text-slate-500 uppercase tracking-tighter">
                                            <span>Load</span>
                                            <span>{agent.load}%</span>
                                        </div>
                                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-purple-500 to-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.6)]" style={{ width: `${agent.load}%` }} />
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button className="p-2.5 rounded-xl hover:bg-purple-500/10 text-slate-600 hover:text-purple-400 transition-all">
                                            <Play className="w-3.5 h-3.5" />
                                        </button>
                                        <button className="p-2.5 rounded-xl hover:bg-rose-500/10 text-slate-600 hover:text-rose-500 transition-all">
                                            <Square className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="cosmic-glass rounded-3xl overflow-hidden flex flex-col relative">
                    <AetherAssistant />
                </div>
            </div>
        </div>
    );
}
