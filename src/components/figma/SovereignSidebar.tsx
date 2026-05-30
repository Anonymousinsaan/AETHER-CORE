import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Database, 
  Code, 
  Lock, 
  User, 
  LayoutGrid, 
  Bot, 
  Ship 
} from "lucide-react";
import { useState, useEffect } from "react";
import { UserProfilePanel } from "./UserProfilePanel";
import SovereignNexus, { NexusIdentity } from "../../lib/identity/SovereignNexus";

interface ModuleLink {
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  description: string;
}

const modules: ModuleLink[] = [
  { path: "/", icon: LayoutDashboard, label: "Command", description: "Mission Control" },
  { path: "/agents", icon: Bot, label: "Architect", description: "AI Intelligence" },
  { path: "/studio", icon: Database, label: "Studio", description: "Data Grid" },
  { path: "/ship", icon: Ship, label: "Ship", description: "Deployment" },
  { path: "/manager/issues", icon: LayoutGrid, label: "AetherGit", description: "Unified OS Service" },
  { path: "/ide", icon: Code, label: "NVM IDE", description: "Nebulara Code Lab" },
  { path: "/vault", icon: Lock, label: "Vault", description: "Key Store" },
];

export function SovereignSidebar() {
  const location = useLocation();
  const [identity, setIdentity] = useState<NexusIdentity | null>(SovereignNexus.getIdentity());
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    // Listen for identity changes
    const interval = setInterval(() => {
        const current = SovereignNexus.getIdentity();
        if (JSON.stringify(current) !== JSON.stringify(identity)) {
            setIdentity(current);
        }
    }, 1000);
    return () => clearInterval(interval);
  }, [identity]);

  const isConnected = !!identity;

  return (
    <>
      <aside className="w-20 bg-space-black border-r border-glass-border flex flex-col items-center py-6 gap-6 relative z-30">
        {/* Logo/Brand */}
        <div className="flex flex-col items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center">
            <img src="/aether-logo.svg" alt="AETHER CORE" className="w-full h-full" />
          </div>
          <div className="text-[9px] font-mono text-royal-blue tracking-[0.2em] uppercase font-black">
            AETHER GIT
          </div>
        </div>

        {/* Module Navigator */}
        <nav className="flex flex-col gap-4 flex-1">
          {modules.map((module) => {
            const Icon = module.icon;
            const isActive = location.pathname === module.path ||
              (module.path !== "/" && location.pathname.startsWith(module.path));

            return (
              <Link
                key={module.path}
                to={module.path}
                className="relative group"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`
                    w-12 h-12 rounded-xl flex items-center justify-center
                    transition-all duration-300
                    ${isActive
                      ? "bg-sovereign-purple/20 border border-sovereign-purple shadow-lg shadow-sovereign-purple/30"
                      : "bg-space-gray/50 border border-glass-border hover:border-glass-border-hover"
                    }
                  `}
                >
                  <Icon
                    className={`w-5 h-5 transition-colors ${isActive ? "text-royal-blue" : "text-muted-foreground group-hover:text-gold"
                      }`}
                  />
                </motion.div>

                {/* Tooltip */}
                <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50">
                  <div className="glass-surface px-3 py-2 rounded-lg whitespace-nowrap border border-glass-border">
                    <div className="text-sm font-medium">{module.label}</div>
                    <div className="text-xs text-muted-foreground">{module.description}</div>
                  </div>
                </div>

                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeModule"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gold rounded-r-full shadow-[0_0_10px_rgba(251,191,36,0.6)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions: Status + Profile */}
        <div className="flex flex-col items-center gap-4 mt-auto">
          {/* Connection indicator */}
          <motion.div
            animate={{ scale: isConnected ? [1, 1.2, 1] : 1 }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`w-2 h-2 rounded-full shadow-lg ${isConnected ? 'bg-gold shadow-gold/50' : 'bg-red-500 shadow-red-500/50'}`}
          />

          {/* Profile Button */}
          <div className="relative group">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              title={identity?.alias || "Manifest Identity"}
              className={`
                w-12 h-12 rounded-xl flex items-center justify-center
                transition-all duration-300 overflow-hidden border
                relative
                ${isProfileOpen
                  ? "ring-2 ring-sovereign-purple ring-offset-2 ring-offset-space-black border-sovereign-purple"
                  : "border-glass-border hover:border-sovereign-purple/50"
                }
              `}
            >
              {identity ? (
                <div className="w-full h-full bg-sovereign-teal/10 flex flex-col items-center justify-center relative">
                   <User className="w-5 h-5 text-sovereign-teal" />
                   <div className="absolute bottom-0 left-0 w-full h-1 bg-sovereign-teal opacity-40" />
                </div>
              ) : (
                <div className="w-full h-full bg-red-500/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-red-500" />
                </div>
              )}
            </motion.button>

            {/* Tooltip */}
            <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50">
              <div className="glass-surface px-4 py-3 rounded-2xl whitespace-nowrap border border-glass-border shadow-2xl">
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white flex items-center gap-2">
                   {identity?.alias || "UNMANIFESTED"}
                   {identity && <div className="w-1.5 h-1.5 rounded-full bg-sovereign-teal animate-pulse" />}
                </div>
                <div className="text-[8px] font-mono text-royal-blue mt-1 uppercase tracking-widest">{identity?.aeId || "AE_ID_NULL"}</div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Profile Panel */}
      <UserProfilePanel isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    </>
  );
}
