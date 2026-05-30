import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { LayoutDashboard, Database, Code, Lock, Activity } from "lucide-react";

interface ModuleLink {
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  description: string;
}

const modules: ModuleLink[] = [
  { path: "/", icon: LayoutDashboard, label: "Command", description: "Mission Control" },
  { path: "/studio", icon: Database, label: "Studio", description: "Data Grid" },
  { path: "/ide", icon: Code, label: "IDE", description: "Code Lab" },
  { path: "/vault", icon: Lock, label: "Vault", description: "Key Store" },
];

export function SovereignSidebar() {
  const location = useLocation();

  return (
    <aside className="w-20 glass-surface border-r border-glass-border flex flex-col items-center py-6 gap-6">
      {/* Logo/Brand */}
      <div className="flex flex-col items-center gap-2 mb-4">
        <div className="w-10 h-10 rounded-lg sovereign-gradient flex items-center justify-center">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <div className="text-[10px] font-mono text-muted-foreground tracking-wider">
          AETHER
        </div>
      </div>

      {/* Module Navigator */}
      <nav className="flex flex-col gap-4 flex-1">
        {modules.map((module) => {
          const Icon = module.icon;
          const isActive = location.pathname === module.path;
          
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
                  className={`w-5 h-5 transition-colors ${
                    isActive ? "text-sovereign-purple" : "text-muted-foreground group-hover:text-foreground"
                  }`} 
                />
              </motion.div>

              {/* Tooltip */}
              <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50">
                <div className="glass-surface px-3 py-2 rounded-lg whitespace-nowrap">
                  <div className="text-sm font-medium">{module.label}</div>
                  <div className="text-xs text-muted-foreground">{module.description}</div>
                </div>
              </div>

              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeModule"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-sovereign-purple rounded-r-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* System Status Indicator */}
      <div className="mt-auto">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-2 h-2 rounded-full bg-sovereign-teal shadow-lg shadow-sovereign-teal/50"
        />
      </div>
    </aside>
  );
}
