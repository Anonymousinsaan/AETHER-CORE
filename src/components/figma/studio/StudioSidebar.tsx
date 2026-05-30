import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import {
    Table as TableIcon,
    Terminal,
    Users,
    HardDrive,
    Database,
    Zap,
    BarChart3,
    Settings,
    Plus,
    Building2,
    ChevronDown
} from "lucide-react";

interface StudioModule {
    path: string;
    icon: React.ComponentType<{ className?: string }>;
    label: string;
}

const studioModules: StudioModule[] = [
    { path: "/studio", icon: TableIcon, label: "Table Editor" },
    { path: "/studio/sql", icon: Terminal, label: "SQL Editor" },
    { path: "/studio/auth", icon: Users, label: "Authentication" },
    { path: "/studio/storage", icon: HardDrive, label: "Storage" },
    { path: "/studio/database", icon: Database, label: "Database" },
    { path: "/studio/functions", icon: Zap, label: "Edge Functions" },
    { path: "/studio/observability", icon: BarChart3, label: "Observability" },
    { path: "/studio/settings", icon: Settings, label: "Settings" },
];

export function StudioSidebar() {
    const location = useLocation();
    const [isOrgOpen, setIsOrgOpen] = useState(false);

    return (
        <aside className="w-16 flex flex-col items-center py-4 bg-space-black/40 border-r border-glass-border gap-6">
            <div className="flex flex-col gap-4 items-center">
                {/* Org/Project Switcher */}
                <button
                    onClick={() => setIsOrgOpen(!isOrgOpen)}
                    className="w-10 h-10 rounded-xl bg-sovereign-purple/10 border border-sovereign-purple/30 flex items-center justify-center text-sovereign-purple hover:bg-sovereign-purple/20 transition-all relative group"
                >
                    <Building2 className="w-5 h-5" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-space-black border border-glass-border flex items-center justify-center">
                        <ChevronDown className="w-2.5 h-2.5" />
                    </div>
                    {/* Tooltip */}
                    <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50">
                        <div className="glass-surface px-3 py-1.5 rounded-md whitespace-nowrap border border-glass-border">
                            <div className="text-[10px] font-mono uppercase tracking-wider">Switch Organization</div>
                        </div>
                    </div>
                </button>

                <div className="w-8 h-px bg-glass-border/30" />

                <button className="w-10 h-10 rounded-xl bg-white/5 border border-glass-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-glass-border-hover transition-all group relative">
                    <Plus className="w-5 h-5" />
                    {/* Tooltip */}
                    <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50">
                        <div className="glass-surface px-3 py-1.5 rounded-md whitespace-nowrap border border-glass-border">
                            <div className="text-[10px] font-mono uppercase tracking-wider">New Project</div>
                        </div>
                    </div>
                </button>
            </div>

            <nav className="flex flex-col gap-2">
                {studioModules.map((module) => {
                    const Icon = module.icon;
                    const isActive = location.pathname === module.path;

                    return (
                        <Link
                            key={module.path}
                            to={module.path}
                            className="relative group"
                        >
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className={`
                  w-10 h-10 rounded-lg flex items-center justify-center
                  transition-all duration-300
                  ${isActive
                                        ? "bg-sovereign-purple/30 text-sovereign-purple border border-sovereign-purple/50 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                                        : "text-muted-foreground hover:text-foreground hover:bg-space-gray/50"
                                    }
                `}
                            >
                                <Icon className="w-5 h-5" />
                            </motion.div>

                            {/* Tooltip */}
                            <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50">
                                <div className="glass-surface px-3 py-1.5 rounded-md whitespace-nowrap border border-glass-border">
                                    <div className="text-[10px] font-mono uppercase tracking-wider">{module.label}</div>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
