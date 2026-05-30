import { LayoutDashboard, Database, Code2, Settings, Zap, Users, Globe, Sparkles, Cpu, Bot, CheckSquare, Package, Ship, ClipboardList } from "lucide-react";
import { cn } from "../../lib/utils";
import { motion } from "framer-motion";
import { useModules } from "../../lib/ModuleContext";

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const coreNavItems = [
    { id: "vision", label: "Executive Vision", icon: Sparkles },
    { id: "dashboard", label: "Main Console", icon: LayoutDashboard },
    { id: "infrastructure", label: "Infrastructure", icon: Cpu },
    { id: "settings", label: "Vault Settings", icon: Settings },
];

const moduleNavItems = [
    { id: "agents", label: "AI Architect", icon: Bot, moduleId: "agents" },
    { id: "studio", label: "Data Studio", icon: Database, moduleId: "studio" },
    { id: "ship", label: "Sovereign Ship", icon: Ship, moduleId: "ship" },
    { id: "manager", label: "Aether Manager", icon: ClipboardList, moduleId: "manager" },
    { id: "ide", label: "IDE Room", icon: Code2, moduleId: "ide" },
];

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
    const { isModuleEnabled, toggleModule, modules } = useModules();

    return (
        <div className="w-64 h-full border-r border-purple-500/10 cosmic-glass flex flex-col p-6 relative z-50">
            <div className="flex items-center gap-3 px-1 mb-10">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-violet-600 border border-purple-400/30 flex items-center justify-center cosmic-glow">
                    <Zap className="w-4 h-4 text-white" fill="currentColor" />
                </div>
                <div className="flex flex-col">
                    <span className="font-black text-sm tracking-[0.2em] text-white leading-none">AETHER</span>
                    <span className="text-[9px] font-bold text-purple-400 uppercase tracking-widest mt-1">Sovereign OS</span>
                </div>
            </div>

            <nav className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2">
                {/* Core Navigation */}
                <div className="space-y-1.5">
                    <div className="px-2 mb-2">
                        <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Core</span>
                    </div>
                    {coreNavItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={cn(
                                "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group relative",
                                activeTab === item.id
                                    ? "text-white bg-gradient-to-r from-purple-600/20 to-violet-600/10 border border-purple-400/30 cosmic-glow"
                                    : "text-slate-500 hover:text-slate-200 hover:bg-white/[0.03] border border-transparent hover:border-purple-500/20"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon className={cn(
                                    "w-4 h-4 transition-all duration-300",
                                    activeTab === item.id ? "text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]" : "text-slate-600 group-hover:text-purple-400"
                                )} />
                                <span className="text-[10px] font-black uppercase tracking-[0.15em]">{item.label}</span>
                            </div>

                            {activeTab === item.id && (
                                <motion.div
                                    layoutId="active-nav-indicator"
                                    className="absolute left-0 w-1 h-5 bg-gradient-to-b from-purple-400 to-violet-500 rounded-r-full shadow-[0_0_15px_rgba(139,92,246,0.9)]"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Modules Section */}
                <div className="space-y-1.5">
                    <div className="px-2 mb-2 flex items-center gap-2">
                        <Package className="w-3 h-3 text-purple-400" />
                        <span className="text-[8px] font-black text-purple-400 uppercase tracking-widest">Modules</span>
                    </div>
                    {moduleNavItems.map((item) => {
                        const enabled = isModuleEnabled(item.moduleId);
                        const moduleConfig = modules.find(m => m.id === item.moduleId);

                        return (
                            <div key={item.id} className="group">
                                <button
                                    onClick={() => enabled && setActiveTab(item.id)}
                                    disabled={!enabled}
                                    className={cn(
                                        "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 relative",
                                        !enabled && "opacity-40 cursor-not-allowed",
                                        enabled && activeTab === item.id
                                            ? "text-white bg-gradient-to-r from-purple-600/20 to-violet-600/10 border border-purple-400/30 cosmic-glow"
                                            : enabled
                                                ? "text-slate-500 hover:text-slate-200 hover:bg-white/[0.03] border border-transparent hover:border-purple-500/20"
                                                : "text-slate-700 border border-transparent"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <item.icon className={cn(
                                            "w-4 h-4 transition-all duration-300",
                                            enabled && activeTab === item.id ? "text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]" :
                                                enabled ? "text-slate-600 group-hover:text-purple-400" : "text-slate-800"
                                        )} />
                                        <div className="flex flex-col items-start">
                                            <span className="text-[10px] font-black uppercase tracking-[0.15em]">{item.label}</span>
                                            {moduleConfig && (
                                                <span className="text-[7px] font-bold text-slate-600 uppercase tracking-wider">
                                                    {moduleConfig.ramEstimate}MB
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <button
                                        onClick={(e) => { e.stopPropagation(); toggleModule(item.moduleId); }}
                                        className={cn(
                                            "w-8 h-4 rounded-full transition-all duration-300 relative",
                                            enabled ? "bg-purple-500/30 border border-purple-400/50" : "bg-slate-800/50 border border-slate-700/50"
                                        )}
                                    >
                                        <motion.div
                                            animate={{ x: enabled ? 16 : 0 }}
                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                            className={cn(
                                                "w-3 h-3 rounded-full absolute top-0.5 left-0.5",
                                                enabled ? "bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]" : "bg-slate-600"
                                            )}
                                        />
                                    </button>

                                    {enabled && activeTab === item.id && (
                                        <motion.div
                                            layoutId="active-nav-indicator"
                                            className="absolute left-0 w-1 h-5 bg-gradient-to-b from-purple-400 to-violet-500 rounded-r-full shadow-[0_0_15px_rgba(139,92,246,0.9)]"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </nav>

            <div className="mt-8 space-y-4">
                <div className="px-4 py-5 rounded-2xl cosmic-glass-strong relative overflow-hidden group">
                    <div className="absolute inset-0 bg-purple-500/[0.03] group-hover:bg-purple-500/[0.08] transition-colors" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-3">
                            <Globe className="w-3.5 h-3.5 text-purple-400" />
                            <span className="text-[9px] font-black text-purple-300 uppercase tracking-widest">Mesh Integrity</span>
                        </div>
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-purple-500 to-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.6)]"
                                initial={{ width: "0%" }}
                                animate={{ width: "94%" }}
                                transition={{ duration: 2, ease: "easeOut" }}
                            />
                        </div>
                        <div className="flex justify-between mt-2 text-[8px] font-black uppercase tracking-tighter">
                            <span className="text-slate-500">Stable Node Count: 12</span>
                            <span className="text-purple-400">94%</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 px-4 py-2 rounded-xl text-slate-500 hover:text-purple-300 hover:bg-purple-500/10 cursor-pointer transition-all duration-300 group border border-transparent hover:border-purple-500/20">
                    <Users className="w-4 h-4 text-slate-600 group-hover:text-purple-400 transition-colors" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Network Auth</span>
                </div>
            </div>
        </div>
    );
}
