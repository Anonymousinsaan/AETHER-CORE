import { motion } from "framer-motion";
import { Cpu, Bot, Database, Code2, Globe, Sparkles, ArrowRight } from "lucide-react";

export function Dashboard() {
    const features = [
        {
            id: "infrastructure",
            title: "Infrastructure Pulse",
            desc: "Global resource monitoring and mesh persistence stats.",
            icon: Cpu,
            status: "Online",
            color: "text-purple-400",
            bg: "bg-purple-500/10"
        },
        {
            id: "agents",
            title: "Agent Network",
            desc: "Directed cognitive processing and autonomous task execution.",
            icon: Bot,
            status: "14 Nodes",
            color: "text-purple-400",
            bg: "bg-purple-500/10"
        },
        {
            id: "studio",
            title: "Data Studio",
            desc: "Sovereign handling of Supabase and Postgres persistence layers.",
            icon: Database,
            status: "Connected",
            color: "text-emerald-400",
            bg: "bg-emerald-500/10"
        },
        {
            id: "ide",
            title: "IDE Room",
            desc: "Tabbed code editor with full filesystem and context awareness.",
            icon: Code2,
            status: "Local",
            color: "text-purple-400",
            bg: "bg-purple-500/5"
        },
        {
            id: "vcs",
            title: "Control Hub",
            desc: "Temporal stream management and Git-based mesh synchronization.",
            icon: Globe,
            status: "Synced",
            color: "text-purple-400",
            bg: "bg-purple-500/5"
        }
    ];

    return (
        <div className="flex flex-col h-full space-y-12 animate-in fade-in duration-700">
            <header className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
                        <span className="text-[10px] font-black text-purple-400 uppercase tracking-[0.3em]">System Overview</span>
                    </div>
                    <h1 className="text-5xl font-black text-white uppercase tracking-tighter">
                        Executive <span className="text-cosmic-gradient">Showcase</span>
                    </h1>
                </div>
                <div className="cosmic-glass-strong px-6 py-3 rounded-2xl flex items-center gap-4">
                    <span className="text-[10px] font-black text-purple-300 uppercase tracking-widest">Global Load</span>
                    <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div
                                key={i}
                                className={`w-1 h-3 rounded-full transition-all ${i < 4 ? 'bg-purple-500 shadow-[0_0_8px_rgba(139,92,246,0.6)]' : 'bg-slate-800'}`}
                            />
                        ))}
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, i) => (
                    <motion.div
                        key={feature.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="cosmic-glass rounded-[32px] p-8 flex flex-col justify-between aspect-square group hover:border-purple-400/40 glow-hover relative overflow-hidden"
                    >
                        <div className={`absolute top-0 right-0 w-40 h-40 ${feature.bg} blur-[80px] rounded-full -mr-20 -mt-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-8">
                                <div className={`w-14 h-14 rounded-2xl ${feature.bg} border border-purple-400/20 flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all duration-300`}>
                                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                                </div>
                                <span className={`text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border border-purple-400/20 bg-purple-500/10 text-purple-300`}>
                                    {feature.status}
                                </span>
                            </div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-4 group-hover:text-purple-300 transition-colors">{feature.title}</h3>
                            <p className="text-xs text-slate-400 font-medium leading-relaxed">{feature.desc}</p>
                        </div>

                        <div className="relative z-10 flex items-center gap-3 text-purple-300 text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">
                            Initialize Module <ArrowRight className="w-4 h-4 text-purple-400" />
                        </div>
                    </motion.div>
                ))}

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="p-8 rounded-[32px] cosmic-gradient-vibrant flex flex-col justify-center items-center text-center aspect-square cosmic-glow-strong group cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                        <Sparkles className="w-8 h-8 text-white animate-pulse" />
                    </div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter leading-none mb-3">Power Your<br />Vision</h3>
                    <p className="text-[10px] text-white/80 font-black uppercase tracking-widest">Connect New Node</p>
                </motion.div>
            </div>
        </div>
    );
}
