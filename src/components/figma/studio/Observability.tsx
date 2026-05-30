import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, LineChart, Activity, Clock, Search, Filter, Download, List, Grid3X3 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";

const performanceData = [
    { time: '00:00', load: 12, latency: 15 },
    { time: '04:00', load: 18, latency: 22 },
    { time: '08:00', load: 45, latency: 38 },
    { time: '12:00', load: 85, latency: 45 },
    { time: '16:00', load: 65, latency: 32 },
    { time: '20:00', load: 35, latency: 20 },
    { time: '23:59', load: 22, latency: 18 },
];

export function Observability() {
    const [view, setView] = useState<'charts' | 'logs'>('charts');

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-space-black/40 backdrop-blur-xl">
                <div>
                    <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                        <BarChart3 className="w-5 h-5 text-sovereign-teal" />
                        Mesh Pulse
                    </h2>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Real-time Observability & Telemetry</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex bg-space-black/50 p-1 rounded-lg border border-glass-border">
                        <button
                            onClick={() => setView('charts')}
                            className={`p-2 rounded-md transition-all ${view === 'charts' ? 'bg-sovereign-purple/20 text-sovereign-purple shadow-lg' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            <Grid3X3 className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setView('logs')}
                            className={`p-2 rounded-md transition-all ${view === 'logs' ? 'bg-sovereign-purple/20 text-sovereign-purple shadow-lg' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            <List className="w-4 h-4" />
                        </button>
                    </div>
                    <button className="px-4 py-2 glass-surface border border-glass-border rounded-lg text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground">
                        <Download className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-auto p-8 custom-scrollbar">
                {view === 'charts' ? (
                    <div className="space-y-8">
                        {/* Metric Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <MetricCard label="Request Volume" value="1.2M" trend="+12%" color="teal" />
                            <MetricCard label="Avg Latency" value="24ms" trend="-4ms" color="purple" />
                            <MetricCard label="Error Rate" value="0.04%" trend="-0.01%" color="teal" />
                            <MetricCard label="Database Connections" value="48/100" trend="Stable" color="purple" />
                        </div>

                        {/* Big Chart */}
                        <div className="glass-surface p-6 rounded-2xl border border-glass-border bg-space-black/30 h-[400px] flex flex-col">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                                    <Activity className="w-4 h-4 text-sovereign-purple" />
                                    System Load & Performance
                                </div>
                                <div className="flex items-center gap-4 text-[10px] font-mono">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-sovereign-purple" /> Load
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-sovereign-teal" /> Latency
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={performanceData}>
                                        <defs>
                                            <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="tealGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                        <XAxis dataKey="time" stroke="#ffffff20" fontSize={10} axisLine={false} tickLine={false} />
                                        <YAxis stroke="#ffffff20" fontSize={10} axisLine={false} tickLine={false} />
                                        <RechartsTooltip
                                            contentStyle={{ backgroundColor: '#0a0a0f', borderRadius: '8px', border: '1px solid #ffffff1a' }}
                                            itemStyle={{ fontSize: '12px' }}
                                        />
                                        <Area type="monotone" dataKey="load" stroke="#8b5cf6" fillOpacity={1} fill="url(#purpleGradient)" strokeWidth={2} />
                                        <Area type="monotone" dataKey="latency" stroke="#2dd4bf" fillOpacity={1} fill="url(#tealGradient)" strokeWidth={2} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="glass-surface rounded-xl border border-glass-border bg-space-black/20 overflow-hidden">
                        <div className="p-4 border-b border-glass-border flex items-center justify-between bg-space-black/40">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input type="text" placeholder="Search system logs..." className="bg-space-black border border-glass-border rounded-lg pl-10 pr-4 py-1.5 text-xs outline-none w-80" />
                                </div>
                                <button className="flex items-center gap-2 text-[10px] text-muted-foreground hover:text-foreground">
                                    <Filter className="w-3.5 h-3.5" /> Filter
                                </button>
                            </div>
                            <span className="text-[10px] text-muted-foreground font-mono">Synced 2s ago</span>
                        </div>
                        <div className="divide-y divide-glass-border/30">
                            {[
                                { time: "23:51:02", type: "INFO", msg: "Edge function 'process-mesh' completed in 142ms", code: "200" },
                                { time: "23:48:15", type: "WARN", msg: "Database connection pool approaching threshold (85%)", code: "429" },
                                { time: "23:45:30", type: "INFO", msg: "New OAuth node established: agent.omega", code: "200" },
                                { time: "23:42:11", type: "ERR", msg: "Failed to persist grid state: permission denied", code: "403" },
                            ].map((log, i) => (
                                <div key={i} className="px-6 py-4 flex items-center gap-6 hover:bg-white/5 transition-colors font-mono text-[10px]">
                                    <span className="text-muted-foreground w-16">{log.time}</span>
                                    <span className={`w-12 font-bold ${log.type === 'ERR' ? 'text-red-400' : log.type === 'WARN' ? 'text-yellow-400' : 'text-sovereign-teal'}`}>{log.type}</span>
                                    <span className="flex-1 text-foreground/80">{log.msg}</span>
                                    <span className="text-muted-foreground px-2 py-0.5 bg-space-black rounded border border-glass-border">{log.code}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function MetricCard({ label, value, trend, color }: { label: string, value: string, trend: string, color: 'teal' | 'purple' }) {
    return (
        <div className="glass-surface p-5 rounded-xl border border-glass-border bg-space-black/30">
            <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-3 font-mono">{label}</div>
            <div className="flex items-baseline justify-between">
                <div className="text-2xl font-bold font-mono">{value}</div>
                <div className={`text-[9px] font-bold ${trend.startsWith('+') ? 'text-sovereign-teal' : trend.startsWith('-') ? 'text-red-400' : 'text-muted-foreground'}`}>
                    {trend}
                </div>
            </div>
        </div>
    );
}
