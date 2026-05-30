import { Bot, Cpu, Terminal, MoreHorizontal } from "lucide-react";
export function ActiveAgentsCard() {
    const agents = [
        { name: "RefactorGhost-01", task: "Optimizing Rayon Backend", status: "Active" },
        { name: "DocGenie", task: "Building API Wiki", status: "Active" },
        { name: "SovereignShield", task: "Penetration Testing", status: "Idle" },
    ];

    return (
        <div className="flex flex-col h-full bg-[#050506] border border-white/5 rounded-2xl p-6 relative shadow-2xl overflow-hidden group">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded border border-brand/20 bg-brand/5 flex items-center justify-center">
                        <Bot className="w-4 h-4 text-brand" />
                    </div>
                    <div>
                        <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Active Agent Instances</h3>
                        <p className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.1em] mt-0.5">Distributed Cognitive Network</p>
                    </div>
                </div>
                <button className="p-1.5 rounded bg-[#0a0a0b] border border-white/5 text-slate-500 hover:text-slate-200">
                    <MoreHorizontal className="w-3.5 h-3.5" />
                </button>
            </div>

            <div className="space-y-2 flex-1">
                {agents.map((agent) => (
                    <div key={agent.name} className="p-3 rounded border border-white/[0.02] bg-white/[0.01] flex items-center justify-between group hover:bg-white/[0.03] transition-all">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded border border-white/5 bg-white/[0.02] flex items-center justify-center group-hover:border-white/10 transition-colors">
                                {agent.name === "RefactorGhost-01" ? <Cpu className="w-3.5 h-3.5 text-slate-500" /> : <Terminal className="w-3.5 h-3.5 text-slate-500" />}
                            </div>
                            <div>
                                <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{agent.name}</p>
                                <p className="text-[8px] text-slate-600 font-bold uppercase tracking-tighter mt-0.5">{agent.task}</p>
                            </div>
                        </div>
                        <div className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${agent.status === "Active" ? "bg-brand/5 text-brand border-brand/20" : "bg-slate-500/5 text-slate-700 border-white/5"
                            }`}>
                            {agent.status}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center justify-between text-[8px] text-slate-500 uppercase font-black tracking-[0.2em] mb-2 px-1">
                    <span>Efficiency Metric</span>
                    <span className="text-brand">94.8%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-[94.8%] bg-brand shadow-[0_0_15px_rgba(30,255,150,0.5)]" />
                </div>
            </div>
        </div>
    );
}
