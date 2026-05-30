import { useState, useEffect } from "react";
import { Github, Cloud, Database as DbIcon, RefreshCw } from "lucide-react";
import { useVault } from "../../lib/VaultContext";
import { fetchSupabaseStats, fetchGitHubStats } from "../../lib/integrations";

export function InfrastructureCard() {
    const { keys, isConfigured } = useVault();
    const [loading, setLoading] = useState(false);
    const [ghData, setGhData] = useState<any>(null);
    const [sbData, setSbData] = useState<any>(null);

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

    const stats = [
        {
            label: "Vercel",
            value: ghData?.deployStatus || "Checking",
            status: ghData?.deployStatus === "Active" ? "success" : "neutral",
            icon: Cloud
        },
        {
            label: "Supabase",
            value: sbData?.value === "Connected" ? sbData.dbSize : sbData?.value || "Offline",
            status: sbData?.status === "success" ? "success" : "error",
            icon: DbIcon
        },
        {
            label: "GitHub",
            value: ghData?.value || "Disconnected",
            status: ghData?.status === "success" ? "success" : "error",
            icon: Github
        },
    ];

    return (
        <div className="flex flex-col h-full bg-[#050506] border border-white/5 rounded-2xl p-6 relative shadow-2xl overflow-hidden group">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Infrastructure Pulse</h3>
                    <p className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.1em] mt-0.5">External Mesh Synchronization</p>
                </div>
                <button
                    onClick={refreshStats}
                    disabled={loading || !isConfigured}
                    className="p-1.5 rounded bg-[#0a0a0b] border border-white/5 text-slate-500 hover:text-slate-200 transition-colors disabled:opacity-30"
                >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                </button>
            </div>

            {!isConfigured ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4 space-y-4">
                    <div className="w-12 h-12 rounded border border-brand/20 bg-brand/5 flex items-center justify-center">
                        <Cloud className="w-6 h-6 text-brand/20" />
                    </div>
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest max-w-[180px] leading-relaxed">Cryptographic handshake required for pulse monitoring.</p>
                </div>
            ) : (
                <div className="space-y-4 flex-1">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex items-center justify-between group cursor-pointer p-3 rounded border border-white/[0.02] bg-white/[0.01] hover:bg-white/[0.03] transition-all">
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded border border-white/5 bg-white/[0.02] flex items-center justify-center group-hover:border-white/10 transition-colors">
                                    <stat.icon className="w-3.5 h-3.5 text-slate-500" />
                                </div>
                                <div>
                                    <p className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em]">{stat.label}</p>
                                    <p className="text-[11px] font-black text-white uppercase tracking-widest mt-0.5 font-mono">
                                        {loading ? <span className="opacity-30 animate-pulse italic">SYNCING...</span> : stat.value}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-1">
                                <span className="text-[7px] font-black text-slate-700 uppercase tracking-tighter">Status</span>
                                <div className={`w-2 h-2 rounded-full transition-all duration-700 ${stat.status === "success" ? "bg-brand shadow-[0_0_10px_rgba(30,255,150,0.3)]" :
                                    stat.status === "warning" ? "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.3)]" :
                                        stat.status === "error" ? "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.3)]" :
                                            "bg-slate-700"
                                    }`} />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-8 pt-6 border-t border-white/5">
                <button className="w-full py-2 px-4 rounded bg-brand/10 border border-brand/20 text-brand text-[9px] font-black hover:bg-brand/20 transition-all uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                    Management Console <ArrowRight />
                </button>
            </div>
        </div>
    );
}

function ArrowRight() {
    return (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
    );
}
