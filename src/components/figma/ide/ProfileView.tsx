import { User, Shield, Zap, Globe, Github, Twitter, ExternalLink } from "lucide-react";

export function ProfileView() {
    const stats = [
        { label: "Protocols", value: "124" },
        { label: "Stability", value: "99.2%" },
        { label: "Nodes", value: "1.2k" },
    ];

    return (
        <div className="flex flex-col h-full bg-space-black select-none">
            <div className="p-6 text-center border-b border-glass-border bg-gradient-to-b from-sovereign-purple/5 to-transparent">
                <div className="relative inline-block mb-4">
                    <div className="w-20 h-20 rounded-full border-2 border-sovereign-purple p-1 shadow-glow-purple">
                        <div className="w-full h-full rounded-full bg-sovereign-purple/20 flex items-center justify-center overflow-hidden">
                            <User className="w-10 h-10 text-sovereign-purple" />
                        </div>
                    </div>
                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-sovereign-teal rounded-full border-4 border-space-black flex items-center justify-center">
                        <Shield className="w-3 h-3 text-black" />
                    </div>
                </div>
                <h2 className="text-sm font-black uppercase tracking-[0.2em]">Anonymous Insan</h2>
                <p className="text-[10px] text-muted-foreground font-mono mt-1 opacity-60">Sovereign Architect</p>
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar p-4 space-y-6">
                <div className="grid grid-cols-3 gap-2">
                    {stats.map((s, i) => (
                        <div key={i} className="p-2 rounded-lg bg-white/5 border border-glass-border text-center">
                            <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">{s.label}</div>
                            <div className="text-xs font-black font-mono text-sovereign-teal">{s.value}</div>
                        </div>
                    ))}
                </div>

                <div className="space-y-4">
                    <div className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground/60 flex items-center gap-2">
                        <Zap className="w-3 h-3" /> Connectivity
                    </div>
                    <div className="space-y-2">
                        <LinkItem icon={Globe} label="Aether Mesh" value="Connected" active />
                        <LinkItem icon={Github} label="Github" value="Linked" />
                        <LinkItem icon={Twitter} label="X / Twitter" value="@insan_aether" />
                    </div>
                </div>

                <div className="pt-4">
                    <button className="w-full py-2 bg-sovereign-purple/20 border border-sovereign-purple/40 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] hover:bg-sovereign-purple/30 transition-all flex items-center justify-center gap-2">
                        Manage Identity <ExternalLink className="w-3 h-3" />
                    </button>
                </div>
            </div>
        </div>
    );
}

function LinkItem({ icon: Icon, label, value, active }: any) {
    return (
        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors group cursor-pointer border border-transparent hover:border-glass-border">
            <div className="flex items-center gap-3">
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-sovereign-teal' : 'text-muted-foreground'}`} />
                <span className="text-[11px] font-mono text-muted-foreground group-hover:text-foreground">{label}</span>
            </div>
            <span className={`text-[9px] font-mono ${active ? 'text-sovereign-teal' : 'text-muted-foreground/40'}`}>{value}</span>
        </div>
    );
}
