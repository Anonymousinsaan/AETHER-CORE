import { motion } from "framer-motion";
import { Sparkles, Zap, Shield, Cpu } from "lucide-react";

export function Vision() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] cosmic-bg relative overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/30 blur-[150px] rounded-full animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-violet-600/20 blur-[150px] rounded-full animate-float" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center z-10 max-w-3xl"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full cosmic-glass-strong text-purple-300 text-[10px] font-black uppercase tracking-[0.2em] mb-8 cosmic-glow">
                    <Sparkles className="w-3 h-3" />
                    <span>More than a workspace</span>
                </div>

                <h1 className="text-6xl md:text-7xl font-black text-white tracking-tight leading-[0.9] mb-8">
                    YOUR SYSTEM SHOULD DO MORE THAN <span className="text-cosmic-gradient-bright">LOOK GOOD</span>
                </h1>

                <p className="text-lg text-slate-300 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
                    Sovereign unites agents, data, and code into a single high-performance engine.
                    Control your entire mesh from one executive command center.
                </p>

                <div className="flex items-center justify-center gap-4">
                    <button className="cosmic-button">
                        Initialize Mesh
                    </button>
                    <button className="cosmic-button-outline">
                        View Schema
                    </button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 w-full max-w-5xl z-10">
                {[
                    { title: "AI-Powered Logic", desc: "Autonomous agent network for codebase optimization.", icon: Cpu },
                    { title: "Sovereign Vault", desc: "Encrypted key management with Stronghold integration.", icon: Shield },
                    { title: "Rapid Deployment", desc: "One-click Vercel and Supabase synchronization.", icon: Zap },
                ].map((feature, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                        className="p-8 cosmic-glass rounded-2xl group hover:border-purple-400/40 glow-hover"
                    >
                        <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-400/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all duration-300">
                            <feature.icon className="w-5 h-5 text-purple-400" />
                        </div>
                        <h3 className="text-sm font-black text-white uppercase tracking-widest mb-3">{feature.title}</h3>
                        <p className="text-xs text-slate-400 font-medium leading-relaxed">{feature.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
