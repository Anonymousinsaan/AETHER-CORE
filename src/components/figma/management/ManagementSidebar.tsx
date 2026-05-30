import { Link, useLocation } from "react-router-dom";
import {
    LayoutGrid,
    MessageSquare,
    GitPullRequest,
    Activity,
    BarChart3,
    Settings,
    ChevronLeft,
    CheckSquare,
    Zap,
    RotateCcw,
    Layers,
    FileText,
    Library
} from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
    { icon: LayoutGrid, label: "Dashboard", path: "/manager" },
    { icon: CheckSquare, label: "Issues", path: "/manager/issues" },
    { icon: RotateCcw, label: "Cycles", path: "/manager/cycles" },
    { icon: Library, label: "Modules", path: "/manager/modules" },
    { icon: FileText, label: "Pages", path: "/manager/pages" },
    { icon: GitPullRequest, label: "Merge Requests", path: "/manager/mrs" },
    { icon: Activity, label: "Pipelines", path: "/manager/pipelines" },
    { icon: BarChart3, label: "Analytics", path: "/manager/analytics" },
];

export function ManagementSidebar() {
    const location = useLocation();

    return (
        <div className="w-64 h-full border-r border-glass-border flex flex-col bg-space-black/40 backdrop-blur-xl">
            <div className="p-6 border-b border-glass-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-sovereign-teal/20 rounded-lg">
                        <Layers className="w-5 h-5 text-sovereign-teal" />
                    </div>
                    <div>
                        <h2 className="text-xs font-mono font-black uppercase tracking-[0.2em]">Aether Manager</h2>
                        <p className="text-[8px] text-muted-foreground uppercase tracking-widest">Sovereign Project Core</p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`
                                flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-mono uppercase tracking-[0.15em] transition-all group
                                ${isActive
                                    ? "bg-sovereign-purple/10 text-sovereign-purple border border-sovereign-purple/20 shadow-lg shadow-sovereign-purple/5"
                                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                                }
                            `}
                        >
                            <item.icon className={`w-4 h-4 ${isActive ? "text-sovereign-purple" : "text-muted-foreground group-hover:text-foreground"}`} />
                            {item.label}
                            {isActive && (
                                <motion.div
                                    layoutId="active-indicator"
                                    className="ml-auto w-1 h-4 bg-sovereign-purple rounded-full"
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-6 border-t border-glass-border space-y-4">
                <div className="p-4 bg-black/20 rounded-2xl border border-glass-border/30">
                    <div className="text-[8px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2">Project Vitality</div>
                    <div className="h-1.5 w-full bg-glass-border rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-sovereign-teal rounded-full shadow-[0_0_8px_rgba(45,212,191,0.5)]" />
                    </div>
                    <div className="flex items-center justify-between mt-2 text-[8px] font-mono uppercase tracking-widest text-muted-foreground">
                        <span>Velocity</span>
                        <span className="text-sovereign-teal">75%</span>
                    </div>
                </div>

                <Link
                    to="/manager/settings"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
                >
                    <Settings className="w-4 h-4" />
                    Manager Config
                </Link>
            </div>
        </div>
    );
}
