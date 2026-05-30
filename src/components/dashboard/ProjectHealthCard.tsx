import { ShieldCheck, Activity } from "lucide-react";
import { motion } from "framer-motion";

export function ProjectHealthCard() {
    return (
        <div className="h-full p-6 bg-[#050506] border border-white/5 rounded-2xl flex flex-col relative overflow-hidden group shadow-2xl">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded border border-brand/20 bg-brand/5 flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4 text-brand" />
                    </div>
                    <div>
                        <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Project Health</h3>
                        <p className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.1em] mt-0.5">Binary Integrity: VERIFIED</p>
                    </div>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                    <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest leading-none">Nominal</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 flex-1">
                <div className="p-4 rounded border border-white/5 bg-white/[0.01] flex flex-col justify-between">
                    <span className="text-[8px] text-slate-500 uppercase tracking-[0.2em] font-black">System Uptime</span>
                    <span className="text-xl font-black text-white tracking-widest mt-2">99.99<span className="text-slate-600">%</span></span>
                </div>
                <div className="p-4 rounded border border-white/5 bg-white/[0.01] flex flex-col justify-between">
                    <span className="text-[8px] text-slate-500 uppercase tracking-[0.2em] font-black">Mesh Integrity</span>
                    <span className="text-xl font-black text-brand tracking-widest mt-2 uppercase italic">Stable</span>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Activity className="w-3 h-3 text-slate-500" />
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Mesh Propensity</span>
                    </div>
                    <span className="text-[9px] font-mono font-black text-brand tracking-widest">0.4ms</span>
                </div>

                <div className="flex items-end gap-1.5 h-16">
                    {[40, 70, 45, 90, 65, 80, 50, 95, 30, 60, 85, 40, 55, 75, 50, 90, 60, 45].map((h, i) => (
                        <motion.div
                            key={i}
                            className="flex-1 bg-brand/30 rounded-t-px"
                            initial={{ height: 10 }}
                            animate={{ height: `${h}%` }}
                            transition={{ duration: 1.5, delay: i * 0.04, repeat: Infinity, repeatType: "mirror" }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
