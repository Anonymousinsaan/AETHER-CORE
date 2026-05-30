import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity, Cpu, HardDrive, Zap, GitBranch, Database, Terminal, BarChart3 } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, AreaChart, Area } from "recharts";
import { useVault } from "../../lib/VaultContext";
import { fetchGitHubStats, fetchSupabaseStats, fetchGhostWorkers, fetchMeshHealth } from "../../lib/integrations";
import SovereignNexus, { NexusIdentity } from "../../lib/identity/SovereignNexus";
import { Hash, Globe, Lock } from "lucide-react";

// Mock data for visualizations
const meshHealthData = Array.from({ length: 30 }, (_, i) => ({
  value: 85 + Math.random() * 15,
}));

interface StatusCardProps {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  colSpan?: 4 | 6 | 8 | 12;
}

function StatusCard({ title, icon: Icon, children, colSpan = 4 }: StatusCardProps) {
  const colSpanClass = {
    4: "col-span-12 md:col-span-4",
    6: "col-span-12 md:col-span-6",
    8: "col-span-12 md:col-span-8",
    12: "col-span-12"
  }[colSpan];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`glass-surface rounded-2xl p-6 glass-border-glow ${colSpanClass}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-royal-blue/20 rounded-lg">
          <Icon className="w-5 h-5 text-royal-blue" />
        </div>
        <h3 className="font-mono uppercase tracking-wider text-sm">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

export function BentoDashboard() {
  const { keys, isConfigured } = useVault();
  const isSignedIn = isConfigured; // Vault-based auth — no Clerk needed
  const [ghStats, setGhStats] = useState<any>(null);
  const [dbStats, setDbStats] = useState<any>(null);
  const [workers, setWorkers] = useState<any[]>([]);
  const [meshHealth, setMeshHealth] = useState({ status: "checking", redundancy: 0 });
  const [identity] = useState<NexusIdentity | null>(SovereignNexus.getIdentity());

  useEffect(() => {
    async function loadStats() {
      if (keys.githubToken && keys.githubRepo) {
        const gh = await fetchGitHubStats(keys.githubToken, keys.githubRepo);
        setGhStats(gh);
      }
      if (keys.supabaseUrl && keys.supabaseAnonKey) {
        const db = await fetchSupabaseStats(keys.supabaseUrl, keys.supabaseAnonKey);
        setDbStats(db);

        const w = await fetchGhostWorkers(keys.supabaseUrl, keys.supabaseAnonKey);
        setWorkers(w);

        const h = await fetchMeshHealth(keys.supabaseUrl, keys.supabaseAnonKey);
        setMeshHealth(h);
      }
    }
    loadStats();
  }, [keys]);

  return (
    <div className="h-full overflow-y-auto p-4 md:p-8 custom-scrollbar">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="mb-2 flex items-center gap-3">
            <span className="text-2xl md:text-3xl font-mono tracking-[0.2em] uppercase font-black text-white">
              {identity?.alias || "AETHERGIT"} TACTICAL CONTROL
            </span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Activity className="w-6 h-6 text-sovereign-teal" />
            </motion.div>
          </h1>
          <p className="text-xs md:text-sm text-slate-500 font-mono uppercase tracking-widest flex items-center gap-4">
               <span>NODE: {identity?.aeId || "STANDALONE"}</span>
               <span className="w-1 h-1 rounded-full bg-slate-800" />
               <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </p>
        </div>
        
        {identity && (
          <div className="flex gap-2">
            <div className="px-4 py-2 bg-sovereign-teal/10 border border-sovereign-teal/30 rounded-xl flex items-center gap-3">
               <Globe className="w-4 h-4 text-sovereign-teal animate-pulse" />
               <div className="text-[10px] font-black uppercase tracking-widest text-sovereign-teal">Nexus Synchronized</div>
            </div>
          </div>
        )}
      </div>

      {/* 12-Column Bento Grid */}
      <div className="grid grid-cols-12 gap-6 auto-rows-fr">
        {/* Shadow-Web Nexus Integration */}
        <StatusCard title="Shadow Web Nexus" icon={Globe} colSpan={8}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div>
                <div className="text-3xl font-mono mb-1 text-white">AYUSH_G01<span className="text-royal-blue">.nexus</span></div>
                <div className="text-[10px] text-sovereign-teal uppercase tracking-[0.3em] font-black">
                  SHADOW NETWORKS ACTIVE
                </div>
              </div>

              <div className="space-y-2">
                <div className="p-3 bg-white/5 border border-glass-border rounded-xl flex items-center justify-between">
                  <span className="text-[9px] font-black text-slate-500 uppercase">Mesh Resilience</span>
                  <span className="text-[10px] font-mono text-emerald-500">99.8%</span>
                </div>
                <div className="col-span-1 glass-surface border border-glass-border p-6 rounded-[2.5rem] relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                                <BarChart3 className="w-5 h-5 text-purple-400" />
                            </div>
                            <span className="text-[10px] font-mono text-purple-400 font-bold tracking-widest bg-purple-500/5 px-2 py-1 rounded-full border border-purple-500/10 animate-pulse">OPTIMAL</span>
                        </div>
                        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] mb-1">Global Reach</h3>
                        <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-4">Surface Web Indexing</p>
                        
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-[10px] font-mono">
                                <span className="text-slate-500">Mirror Visitors</span>
                                <span className="text-white font-bold">2.4k</span>
                            </div>
                            <div className="w-full h-1 bg-white/5 rounded-full">
                                <div className="h-full bg-purple-400 w-3/4 rounded-full" />
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-mono">
                                <span className="text-slate-500">Resonance Score</span>
                                <span className="text-sovereign-teal font-bold">98.2%</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="p-3 bg-white/5 border border-glass-border rounded-xl flex items-center justify-between">
                  <span className="text-[9px] font-black text-slate-500 uppercase">Anchor</span>
                  <span className="text-[10px] font-mono text-royal-blue text-right ml-4 truncate">{identity?.gmail || "no-anchor"}</span>
                </div>
              </div>
            </div>

            <div className="relative aspect-square max-w-[200px] mx-auto opacity-80">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-0 rounded-full border-2 border-dashed border-sovereign-teal/20" 
               />
               <motion.div 
                 animate={{ rotate: -360 }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-8 rounded-full border border-dashed border-royal-blue/20" 
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <Hash className="w-12 h-12 text-sovereign-teal/40" />
               </div>
            </div>
          </div>
        </StatusCard>

        {/* System Resources */}
        <StatusCard title="Resources" icon={Cpu} colSpan={4}>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[10px] mb-2 font-mono uppercase text-muted-foreground">
                <span>CPU Load</span>
                <span className="text-foreground">32%</span>
              </div>
              <div className="h-1.5 bg-obsidian rounded-full overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "32%" }}
                  className="h-full bg-royal-blue"
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] mb-2 font-mono uppercase text-muted-foreground">
                <span>Memory usage</span>
                <span className="text-foreground">4.2GB / 8GB</span>
              </div>
              <div className="h-1.5 bg-obsidian rounded-full overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "52.5%" }}
                  className="h-full bg-gold"
                  transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                />
              </div>
            </div>
          </div>
        </StatusCard>

        {/* Ghost Workers */}
        <StatusCard title="Ghost Workers" icon={Terminal} colSpan={6}>
          <div className="space-y-3">
            {workers.length > 0 ? workers.map((worker: any, index: number) => (
              <motion.div
                key={worker.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 bg-space-black/30 rounded-lg border border-glass-border"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${worker.status === 'active' ? 'bg-gold animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.5)]' : 'bg-gray-500'
                      }`} />
                    <span className="text-xs font-mono text-royal-blue uppercase font-black">{worker.name}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-mono">{worker.progress}%</span>
                </div>
                <div className="text-[10px] text-foreground/70 mb-2 truncate">{worker.task}</div>
                <div className="h-1 bg-space-gray rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${worker.progress}%` }}
                    className="h-full bg-gold shadow-[0_0_10px_rgba(251,191,36,0.3)]"
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            )) : (
              <div className="p-8 text-center border border-dashed border-glass-border rounded-lg">
                <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">No active workers observed</p>
              </div>
            )}
          </div>
        </StatusCard>

        {/* Infra Pulse */}
        <StatusCard title="Shadow Pulse" icon={GitBranch} colSpan={6}>
          <div className="space-y-2">
            {[
              {
                service: "AetherGit",
                event: ghStats?.lastCommit || "Syncing binary patterns...",
                time: ghStats ? "STABLE" : "...",
                status: ghStats?.status === "success" ? "success" : "info"
              },
              {
                service: "Database",
                event: dbStats?.value || "Establishing Shadow-Mesh Link...",
                time: dbStats ? "ON-GRID" : "...",
                status: dbStats?.status === "success" ? "success" : "error"
              },
              { service: "Local", event: "Binary size: 4.2MB (-120KB)", time: "Current", status: "success" },
            ].map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-2 hover:bg-space-gray/30 rounded-lg transition-colors border border-transparent hover:border-white/5"
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${event.status === 'success' ? 'bg-sovereign-teal animate-pulse' : 'bg-sovereign-purple'
                    }`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2 mb-0.5">
                      <span className="text-[10px] font-mono text-royal-blue uppercase font-black">{event.service}</span>
                      <span className="text-[10px] text-muted-foreground font-mono uppercase">{event.time}</span>
                    </div>
                    <p className="text-xs text-foreground/80 truncate">{event.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </StatusCard>

        {/* Quick Stats */}
        <StatusCard title="Sovereign Performance" icon={Zap} colSpan={4}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground uppercase font-mono">Cold Start</span>
              <span className="text-xs font-mono text-gold">1.2s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground uppercase font-mono">Avg. FPS</span>
              <span className="text-xs font-mono text-gold">60</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground uppercase font-mono">Mesh Latency</span>
              <span className="text-xs font-mono text-gold">{ghStats ? "42ms" : "N/A"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground uppercase font-mono">Uptime</span>
              <span className="text-xs font-mono">Session Local</span>
            </div>
          </div>
        </StatusCard>

        {/* Connections */}
        <StatusCard title="Connections" icon={Database} colSpan={4}>
          <div className="space-y-3">
            {[
              { name: "GitHub API", connected: !!keys.githubToken, latency: "42ms" },
              { name: "Sovereign/Clerk", connected: !!isSignedIn, latency: isSignedIn ? "18ms" : "---" },
              { name: "Supabase Data", connected: dbStats?.status === "success", latency: "18ms" },
              { name: "Local FS", connected: true, latency: "<1ms" },
            ].map((conn, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${conn.connected ? 'bg-gold animate-pulse' : 'bg-red-500'}`} />
                  <span className="text-[10px] font-mono">{conn.name}</span>
                </div>
                <span className="text-[10px] text-muted-foreground font-mono">{conn.latency}</span>
              </div>
            ))}
          </div>
        </StatusCard>

        {/* Storage */}
        <StatusCard title="Local Storage" icon={HardDrive} colSpan={4}>
          <div className="space-y-3">
            <div className="text-center">
              <div className="text-3xl font-mono mb-1">156<span className="text-lg text-muted-foreground">GB</span></div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">Volume Available</div>
            </div>
          </div>
        </StatusCard>
      </div>
    </div>
  );
}