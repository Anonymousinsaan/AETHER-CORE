import { useState } from "react";
import { motion } from "framer-motion";
import {
    BarChart3,
    TrendingUp,
    Activity,
    Users,
    Zap,
    Clock,
    Cpu,
    HardDrive,
    Search,
    ChevronDown,
    Layers,
    Shield
} from "lucide-react";

export function Analytics() {
    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden relative">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-space-black/40 backdrop-blur-xl">
                <div className="flex items-center gap-6">
                    <div>
                        <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                            <BarChart3 className="w-5 h-5 text-sovereign-purple" />
                            Project Intelligence
                        </h2>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Logic Velocity · Mesh Performance</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="bg-space-black/40 p-1 rounded-xl border border-glass-border flex mr-2">
                        <button className="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest bg-sovereign-purple/10 text-foreground border border-sovereign-purple/20">7 Days</button>
                        <button className="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-all">30 Days</button>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-3 sovereign-gradient text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg shadow-sovereign-purple/20"
                    >
                        <TrendingUp className="w-4 h-4" />
                        Export Data
                    </motion.button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto p-8 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard label="Logic Velocity" value="84%" trend="+12%" icon={Zap} color="purple" />
                    <StatCard label="Mesh Health" value="99.9%" trend="Optimal" icon={Activity} color="teal" />
                    <StatCard label="Active Nodes" value="12" trend="+3" icon={Layers} color="purple" />
                    <StatCard label="Sovereign Audit" value="Secure" trend="Verified" icon={Shield} color="teal" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Logic Velocity Stream */}
                    <div className="lg:col-span-2 glass-surface p-8 rounded-[2.5rem] border border-glass-border bg-black/20 flex flex-col h-[400px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <TrendingUp className="w-32 h-32 text-sovereign-purple" />
                        </div>
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xs font-black font-mono uppercase tracking-[0.2em]">Logic Velocity Stream</h3>
                            <button className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground">Commit Logs <ChevronDown className="w-3 h-3" /></button>
                        </div>

                        <div className="flex-1 flex items-end gap-3 px-4 relative">
                            {/* Grid Lines */}
                            <div className="absolute inset-0 flex flex-col justify-between py-1 opacity-10 pointer-events-none">
                                {[...Array(5)].map((_, i) => <div key={i} className="w-full h-px bg-glass-border" />)}
                            </div>

                            {[40, 65, 45, 90, 75, 55, 85, 60, 95, 80, 70, 85].map((h, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ delay: i * 0.05, duration: 1 }}
                                    className="flex-1 sovereign-gradient-alt rounded-t-lg relative group/bar"
                                >
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-space-black border border-glass-border px-2 py-1 rounded text-[8px] font-mono opacity-0 group-hover/bar:opacity-100 transition-opacity z-20 shadow-xl">
                                        {h}% VELOCITY
                                    </div>
                                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/bar:opacity-100 transition-opacity rounded-t-lg" />
                                </motion.div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-6 px-4 text-[8px] font-mono text-muted-foreground uppercase tracking-widest">
                            <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
                        </div>
                    </div>

                    {/* Mesh Distribution Radar */}
                    <div className="glass-surface p-8 rounded-[2.5rem] border border-glass-border bg-black/20 flex flex-col h-[400px]">
                        <h3 className="text-xs font-black font-mono uppercase tracking-[0.2em] mb-8">Mesh Distribution</h3>
                        <div className="flex-1 flex items-center justify-center relative">
                            <div className="w-48 h-48 rounded-full border border-glass-border/30 flex items-center justify-center relative shadow-[inset_0_0_20px_rgba(139,92,246,0.1)]">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                                    className="absolute inset-0 border-t-2 border-sovereign-purple rounded-full shadow-[0_0_15px_rgba(139,92,246,0.5)] opacity-60"
                                />
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                                    className="absolute inset-[10px] border-b-2 border-sovereign-teal rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)] opacity-40"
                                />
                                <div className="text-center relative z-10">
                                    <div className="text-2xl font-black text-foreground font-mono">12</div>
                                    <div className="text-[8px] font-mono text-muted-foreground uppercase tracking-widest">Global Nodes</div>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4 mt-8">
                            <DistributionItem label="Infra Nodes" value="40%" color="purple" />
                            <DistributionItem label="Edge Nodes" value="60%" color="teal" />
                        </div>
                    </div>
                </div>

                {/* Resource Usage Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <ResourceCard label="Compute Load" value="42%" icon={Cpu} />
                    <ResourceCard label="Network Bandwidth" value="1.2 GB/s" icon={Activity} />
                    <ResourceCard label="Storage Capacity" value="64%" icon={HardDrive} />
                </div>
            </div>

            {/* Footer Stats */}
            <div className="h-10 border-t border-glass-border bg-space-black/80 backdrop-blur-md flex items-center px-8 justify-between text-[9px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2 font-black text-sovereign-teal"><div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse" /> Intelligence Sync: Optimal</span>
                    <span className="flex items-center gap-2">Protocol: Sovereign V5.2</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="opacity-40">Analytics Engine Active</span>
                    <div className="w-px h-4 bg-glass-border" />
                    <button className="text-sovereign-purple font-black hover:text-foreground transition-all flex items-center gap-2 uppercase">
                        Generate Audit PDF
                    </button>
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, trend, icon: Icon, color }: any) {
    return (
        <motion.div
            whileHover={{ y: -4, borderColor: color === 'purple' ? 'rgba(139, 92, 246, 0.4)' : 'rgba(45, 212, 191, 0.4)' }}
            className="glass-surface p-6 rounded-3xl border border-glass-border bg-black/20 group"
        >
            <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-${color === 'purple' ? 'sovereign-purple' : 'sovereign-teal'}/10 border border-${color === 'purple' ? 'sovereign-purple' : 'sovereign-teal'}/20`}>
                    <Icon className={`w-5 h-5 text-${color === 'purple' ? 'sovereign-purple' : 'sovereign-teal'}`} />
                </div>
                <div className={`text-[9px] font-black uppercase tracking-widest ${trend === 'Optimal' || trend.startsWith('+') ? 'text-sovereign-teal' : 'text-muted-foreground'}`}>{trend}</div>
            </div>
            <div className="text-2xl font-black text-foreground mb-1">{value}</div>
            <div className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest">{label}</div>
        </motion.div>
    );
}

function DistributionItem({ label, value, color }: any) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${color === 'purple' ? 'bg-sovereign-purple shadow-[0_0_8px_rgba(139,92,246,0.5)]' : 'bg-sovereign-teal shadow-[0_0_8px_rgba(45,212,191,0.5)]'}`} />
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{label}</span>
            </div>
            <span className="text-[10px] font-mono text-foreground font-black">{value}</span>
        </div>
    );
}

function ResourceCard({ label, value, icon: Icon }: any) {
    return (
        <div className="glass-surface p-6 rounded-3xl border border-glass-border bg-black/20 flex items-center gap-6">
            <div className="p-4 bg-white/5 rounded-2xl border border-glass-border">
                <Icon className="w-6 h-6 text-muted-foreground opacity-60" />
            </div>
            <div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">{label}</div>
                <div className="text-lg font-black font-mono text-foreground">{value}</div>
            </div>
        </div>
    );
}
