import { useState, useEffect } from "react";
import { GitBranch, GitCommit, GitPullRequest, Clock, Plus, ArrowUpRight, History, User } from "lucide-react";
import { cn } from "../lib/utils";
import { getGitStatus, getGitLog, getBranches } from "../lib/git";

export function Control() {
    const [status, setStatus] = useState<any[]>([]);
    const [logs, setLogs] = useState<any[]>([]);
    const [branches, setBranches] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const refreshVCS = async () => {
        setLoading(true);
        try {
            const [s, l, b] = await Promise.all([
                getGitStatus(),
                getGitLog(),
                getBranches()
            ]);
            setStatus(s);
            setLogs(l);
            setBranches(b);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refreshVCS();
    }, []);

    return (
        <div className="flex flex-col h-full bg-[#050506] border border-white/5 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in duration-700">
            {/* VCS Header */}
            <header className="h-12 border-b border-white/5 bg-[#0a0a0b] flex items-center justify-between px-6">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <GitBranch className="w-4 h-4 text-brand" />
                        <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Control Hub</span>
                    </div>
                    <div className="h-4 w-px bg-white/5" />
                    <div className="flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full bg-brand animate-pulse" />
                        <span className="text-[9px] font-bold text-brand uppercase tracking-widest">Protocol Active</span>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={refreshVCS}
                        className="flex items-center gap-2 px-3 py-1 rounded bg-[#050506] border border-white/5 text-slate-500 hover:text-slate-200 transition-colors text-[9px] font-black uppercase tracking-widest"
                    >
                        <History className={cn("w-3.5 h-3.5", loading && "animate-spin")} /> Force Sync
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1 rounded bg-brand/10 border border-brand/20 text-brand text-[9px] font-black hover:bg-brand/20 transition-all uppercase tracking-widest">
                        <Plus className="w-3 h-3" /> New Branch
                    </button>
                </div>
            </header>

            <div className="flex-1 flex min-h-0">
                {/* Left: Inventory and Staged */}
                <div className="w-64 border-r border-white/5 flex flex-col bg-[#050506] overflow-hidden">
                    <div className="p-3 border-b border-white/5 bg-white/[0.01]">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Digital Inventory</span>
                    </div>

                    <div className="p-4 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
                        <section>
                            <h3 className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] mb-3">Active Branches</h3>
                            <div className="space-y-1">
                                {branches.map(branch => (
                                    <button key={branch} className="w-full flex items-center justify-between px-2 py-1.5 rounded transition-all bg-white/[0.02] border border-white/5 text-slate-400 group hover:border-brand/30">
                                        <div className="flex items-center gap-2">
                                            <GitBranch className="w-3.5 h-3.5 text-slate-600 group-hover:text-brand" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest">{branch}</span>
                                        </div>
                                        <div className="w-1 h-1 rounded-full bg-brand" />
                                    </button>
                                ))}
                            </div>
                        </section>

                        <section className="flex-1 flex flex-col">
                            <h3 className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] mb-3">Pending Buffer</h3>
                            <div className="space-y-1 min-h-[100px]">
                                {status.length === 0 ? (
                                    <div className="p-4 text-center border border-dashed border-white/5 rounded">
                                        <p className="text-[8px] font-bold text-slate-700 uppercase tracking-widest leading-loose">State Synchronized</p>
                                    </div>
                                ) : (
                                    status.map(file => (
                                        <div key={file.filepath} className="flex items-center justify-between px-2 py-1.5 rounded bg-black/40 border border-white/5 group hover:border-brand/20 transition-colors">
                                            <span className="text-[9px] text-slate-500 font-mono truncate max-w-[120px]">{file.filepath}</span>
                                            <span className="text-[8px] text-brand/60 uppercase font-black tracking-tighter italic">{file.status}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </section>
                    </div>
                </div>

                {/* Right: Temporal Stream / Logs */}
                <div className="flex-1 flex flex-col overflow-hidden bg-[#050506]">
                    <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                        <div className="flex items-center gap-4">
                            <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Temporal Stream</span>
                            <div className="h-3 w-px bg-white/5" />
                            <div className="flex items-center gap-4 text-[8px] font-black text-slate-600 uppercase tracking-widest">
                                <span className="flex items-center gap-1.5"><GitCommit className="w-3 h-3" /> {logs.length} Commits</span>
                                <span className="flex items-center gap-1.5"><GitPullRequest className="w-3 h-3" /> 0 Requests</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                        {logs.map((commit, idx) => (
                            <div key={idx} className="relative pl-8 pb-2 group">
                                <div className="absolute left-0 top-2.5 w-2 h-2 rounded-full bg-[#050506] border-2 border-brand group-hover:bg-brand transition-colors z-10" />
                                {idx !== logs.length - 1 && <div className="absolute left-[3.5px] top-4 w-[1px] h-full bg-white/5" />}

                                <div className="bg-[#0a0a0b] border border-white/5 rounded p-4 hover:border-brand/20 transition-all cursor-pointer">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="space-y-1">
                                            <h4 className="text-[11px] font-black text-slate-100 uppercase tracking-wider leading-tight">{commit.commit.message}</h4>
                                            <div className="flex items-center gap-3 text-[8px] text-slate-600 uppercase font-black tracking-widest">
                                                <span className="flex items-center gap-1.5"><User className="w-2.5 h-2.5" /> {commit.commit.author.name}</span>
                                                <span className="flex items-center gap-1.5"><Clock className="w-2.5 h-2.5" /> {new Date(commit.commit.author.timestamp * 1000).toLocaleTimeString()}</span>
                                            </div>
                                        </div>
                                        <span className="text-[9px] font-mono font-black text-brand bg-brand/5 px-2 py-0.5 rounded border border-brand/10">
                                            {commit.oid.substring(0, 7)}
                                        </span>
                                    </div>
                                    <div className="h-1 w-full bg-white/[0.02] rounded-full overflow-hidden">
                                        <div className="h-full w-full bg-gradient-to-r from-brand/5 via-brand/20 to-brand/5" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* VCS Footer */}
                    <div className="h-12 border-t border-white/5 bg-[#0a0a0b] flex items-center justify-end px-6">
                        <button className="flex items-center gap-2 px-6 py-1.5 rounded bg-brand text-[#050506] text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand/90 transition-all shadow-[0_0_20px_rgba(30,255,150,0.2)]">
                            Reconcile Mesh <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
