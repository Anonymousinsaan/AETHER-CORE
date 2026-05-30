interface HeaderProps {
    activeTab: string;
}

export function Header({ activeTab }: HeaderProps) {
    return (
        <header className="h-12 border-b border-white/5 flex items-center justify-between px-6 bg-[#0a0a0b] z-40">
            <div className="flex items-center gap-3">
                <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em] leading-none">Console</span>
                    <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">AETHER</span>
                        <span className="text-slate-800 text-[10px]">/</span>
                        <span className="text-[11px] font-black text-brand uppercase tracking-[0.1em]">{activeTab}</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end">
                        <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Network Status</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <div className="w-1 h-1 rounded-full bg-brand animate-pulse" />
                            <span className="text-[9px] font-bold text-brand uppercase tracking-tighter">Binary Synced</span>
                        </div>
                    </div>
                </div>

                <div className="h-6 w-px bg-white/5" />

                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="flex flex-col items-end">
                        <span className="text-[10px] font-bold text-white tracking-widest leading-none">ADMINISTRATOR</span>
                        <span className="text-[8px] text-brand font-black uppercase tracking-[0.2em] mt-1 opacity-60">Sovereign Tier</span>
                    </div>
                    <div className="w-8 h-8 rounded border border-brand/20 bg-brand/5 flex items-center justify-center text-[10px] font-black text-brand group-hover:bg-brand/10 transition-colors shadow-[0_0_15px_rgba(30,255,150,0.05)]">
                        AD
                    </div>
                </div>
            </div>
        </header>
    );
}
