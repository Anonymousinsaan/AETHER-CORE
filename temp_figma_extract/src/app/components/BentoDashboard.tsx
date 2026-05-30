import { motion } from "motion/react";
import { Activity, Cpu, HardDrive, Zap, GitBranch, Database, Terminal } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, AreaChart, Area } from "recharts";

// Mock data for visualizations
const meshHealthData = Array.from({ length: 30 }, (_, i) => ({
  value: 85 + Math.random() * 15,
}));

const cpuData = Array.from({ length: 20 }, (_, i) => ({
  value: 20 + Math.random() * 40,
}));

interface StatusCardProps {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  colSpan?: 4 | 6 | 8 | 12;
}

function StatusCard({ title, icon: Icon, children, colSpan = 4 }: StatusCardProps) {
  const colSpanClass = {
    4: "col-span-4",
    6: "col-span-6", 
    8: "col-span-8",
    12: "col-span-12"
  }[colSpan];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-surface rounded-2xl p-6 glass-border-glow ${colSpanClass}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-sovereign-purple/20 rounded-lg">
          <Icon className="w-5 h-5 text-sovereign-purple" />
        </div>
        <h3 className="font-mono uppercase tracking-wider text-sm">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

export function BentoDashboard() {
  const ghostWorkers = [
    { name: "Vesper", task: "Optimizing src/auth.rs", progress: 67, status: "active" },
    { name: "Atlas", task: "Indexing vector embeddings", progress: 100, status: "complete" },
    { name: "Cipher", task: "Reed-Solomon mesh sync", progress: 89, status: "active" },
  ];

  const infraEvents = [
    { service: "GitHub", event: "3 commits pushed to main", time: "2m ago", status: "success" },
    { service: "Vercel", event: "Deployment successful (production)", time: "5m ago", status: "success" },
    { service: "Supabase", event: "Connection health: 99.8%", time: "1m ago", status: "success" },
    { service: "Local", event: "Binary size: 4.2MB (-120KB)", time: "12m ago", status: "info" },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2 flex items-center gap-3">
          <span className="text-3xl font-mono tracking-tight">COMMAND CENTER</span>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Activity className="w-6 h-6 text-sovereign-purple" />
          </motion.div>
        </h1>
        <p className="text-sm text-muted-foreground font-mono">
          Mission Control · Local-First Architecture · {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      {/* 12-Column Bento Grid */}
      <div className="grid grid-cols-12 gap-6 auto-rows-fr">
        {/* Mesh Health - Large Card */}
        <StatusCard title="Mesh Health" icon={Activity} colSpan={8}>
          <div className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-4xl font-mono mb-1">98.7<span className="text-xl text-muted-foreground">%</span></div>
                <div className="text-xs text-sovereign-teal uppercase tracking-wider">Redundancy Achieved</div>
              </div>
              <div className="text-right space-y-1">
                <div className="text-sm text-muted-foreground">Reed-Solomon Active</div>
                <div className="text-xs font-mono text-foreground/70">3 nodes synchronized</div>
              </div>
            </div>
            <div className="h-24">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={meshHealthData}>
                  <defs>
                    <linearGradient id="meshGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    fill="url(#meshGradient)"
                    animationDuration={300}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </StatusCard>

        {/* System Resources */}
        <StatusCard title="Resources" icon={Cpu} colSpan={4}>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-muted-foreground">CPU</span>
                <span className="font-mono">32%</span>
              </div>
              <div className="h-2 bg-space-gray rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "32%" }}
                  className="h-full bg-sovereign-purple"
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-muted-foreground">RAM</span>
                <span className="font-mono">4.2GB / 8GB</span>
              </div>
              <div className="h-2 bg-space-gray rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "52.5%" }}
                  className="h-full bg-sovereign-teal"
                  transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-muted-foreground">Binary</span>
                <span className="font-mono">4.2MB</span>
              </div>
              <div className="h-2 bg-space-gray rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "14%" }}
                  className="h-full bg-sovereign-blue"
                  transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                />
              </div>
            </div>
          </div>
        </StatusCard>

        {/* Ghost Workers */}
        <StatusCard title="Ghost Workers" icon={Terminal} colSpan={6}>
          <div className="space-y-3">
            {ghostWorkers.map((worker, index) => (
              <motion.div
                key={worker.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 bg-space-gray/30 rounded-lg border border-glass-border"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      worker.status === 'active' ? 'bg-sovereign-teal animate-pulse' : 'bg-gray-500'
                    }`} />
                    <span className="text-sm font-mono text-sovereign-purple">{worker.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">{worker.progress}%</span>
                </div>
                <div className="text-xs text-foreground/70 mb-2">{worker.task}</div>
                <div className="h-1 bg-space-gray rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${worker.progress}%` }}
                    className="h-full bg-sovereign-teal"
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </StatusCard>

        {/* Infra Pulse */}
        <StatusCard title="Infra Pulse" icon={GitBranch} colSpan={6}>
          <div className="space-y-2">
            {infraEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-2 hover:bg-space-gray/30 rounded-lg transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-1 w-1.5 h-1.5 rounded-full ${
                    event.status === 'success' ? 'bg-sovereign-teal' : 'bg-sovereign-blue'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2 mb-0.5">
                      <span className="text-xs font-mono text-sovereign-purple">{event.service}</span>
                      <span className="text-xs text-muted-foreground">{event.time}</span>
                    </div>
                    <p className="text-xs text-foreground/80">{event.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </StatusCard>

        {/* Quick Stats */}
        <StatusCard title="Performance" icon={Zap} colSpan={4}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Cold Start</span>
              <span className="text-sm font-mono text-sovereign-teal">1.2s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Avg. FPS</span>
              <span className="text-sm font-mono text-sovereign-teal">60</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Peak RAM</span>
              <span className="text-sm font-mono text-sovereign-teal">487MB</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Uptime</span>
              <span className="text-sm font-mono">2h 34m</span>
            </div>
          </div>
        </StatusCard>

        {/* Connection Status */}
        <StatusCard title="Connections" icon={Database} colSpan={4}>
          <div className="space-y-3">
            {[
              { name: "GitHub API", status: "connected", latency: "42ms" },
              { name: "Supabase", status: "connected", latency: "18ms" },
              { name: "Local FS", status: "active", latency: "<1ms" },
            ].map((conn, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse" />
                  <span className="text-xs">{conn.name}</span>
                </div>
                <span className="text-xs text-muted-foreground font-mono">{conn.latency}</span>
              </div>
            ))}
          </div>
        </StatusCard>

        {/* Storage */}
        <StatusCard title="Storage" icon={HardDrive} colSpan={4}>
          <div className="space-y-3">
            <div className="text-center">
              <div className="text-3xl font-mono mb-1">156<span className="text-lg text-muted-foreground">GB</span></div>
              <div className="text-xs text-muted-foreground">Available</div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="text-center p-2 bg-space-gray/30 rounded">
                <div className="font-mono text-sovereign-purple">2.4GB</div>
                <div className="text-muted-foreground">Projects</div>
              </div>
              <div className="text-center p-2 bg-space-gray/30 rounded">
                <div className="font-mono text-sovereign-teal">890MB</div>
                <div className="text-muted-foreground">Cache</div>
              </div>
            </div>
          </div>
        </StatusCard>
      </div>
    </div>
  );
}