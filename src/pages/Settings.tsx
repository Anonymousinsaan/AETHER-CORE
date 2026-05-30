import { useState } from "react";
import { useVault, SYSTEM_KEYS, VaultKeys } from "../lib/VaultContext";
import {
    Save,
    Shield,
    Github,
    Database as DbIcon,
    CheckCircle2,
    Key,
    ExternalLink,
    Activity,
    Globe,
    Cpu,
    Calendar as CalendarIcon,
    Plus,
    X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";

interface IntegrationCardProps {
    id: string;
    title: string;
    description: string;
    icon: any;
    color: string;
    isConnected: boolean;
    isSystemDefault: boolean;
    usageUrl: string;
    onConnect: () => void;
}

function IntegrationCard({
    title,
    description,
    icon: Icon,
    color,
    isConnected,
    isSystemDefault,
    usageUrl,
    onConnect
}: IntegrationCardProps) {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            className="cosmic-glass p-6 space-y-5 rounded-3xl relative overflow-hidden group"
        >
            <div className={cn("absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl rounded-full -mr-16 -mt-16 transition-opacity group-hover:opacity-20", color)} />

            <div className="flex items-start justify-between">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-500 group-hover:scale-110",
                    isConnected || isSystemDefault ? "bg-white/5 border-white/10" : "bg-red-500/5 border-red-500/10")}>
                    <Icon className={cn("w-6 h-6", isConnected || isSystemDefault ? "text-slate-200" : "text-slate-500")} />
                </div>
                <div className="flex flex-col items-end gap-2">
                    {isConnected ? (
                        <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 text-[8px] font-black uppercase tracking-widest border border-emerald-500/20">
                            PERSONAL MESH ACTIVE
                        </span>
                    ) : isSystemDefault ? (
                        <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 text-[8px] font-black uppercase tracking-widest border border-blue-500/20">
                            SYSTEM DEFAULT ACTIVE
                        </span>
                    ) : (
                        <span className="px-2 py-1 rounded bg-red-500/10 text-red-400 text-[8px] font-black uppercase tracking-widest border border-red-500/20">
                            DISCONNECTED
                        </span>
                    )}
                </div>
            </div>

            <div>
                <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{description}</p>
            </div>

            <div className="flex items-center gap-3 pt-2">
                <button
                    onClick={onConnect}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:border-white/20 transition-all text-slate-300"
                >
                    <Key className="w-3.5 h-3.5" />
                    {isConnected ? "Reconfigure" : "Connect"}
                </button>
                <a
                    href={usageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-500 hover:text-white hover:bg-white/10 transition-all"
                >
                    <Activity className="w-4 h-4" />
                </a>
            </div>
        </motion.div>
    );
}

export function Settings() {
    const { keys, setKeys } = useVault();
    const [editingIntegration, setEditingIntegration] = useState<string | null>(null);
    const [formData, setFormData] = useState<VaultKeys>(keys);
    const [showSaved, setShowSaved] = useState(false);

    const handleSave = () => {
        setKeys(formData);
        setEditingIntegration(null);
        setShowSaved(true);
        setTimeout(() => setShowSaved(false), 3000);
    };

    const integrations = [
        {
            id: 'github',
            title: "GitHub Pulse",
            description: "Synchronize repositories, tasks, and commits across the global VCS network.",
            icon: Github,
            color: "bg-purple-500",
            isConnected: !!localStorage.getItem("aether_sovereign_vault") && !!JSON.parse(localStorage.getItem("aether_sovereign_vault") || '{}').githubToken,
            isSystemDefault: !!SYSTEM_KEYS.githubAccessToken,
            usageUrl: "https://github.com/settings/tokens"
        },
        {
            id: 'supabase',
            title: "Supabase Mesh",
            description: "Direct PostgreSQL orchestration and real-time database synchronization.",
            icon: DbIcon,
            color: "bg-emerald-500",
            isConnected: !!localStorage.getItem("aether_sovereign_vault") && !!JSON.parse(localStorage.getItem("aether_sovereign_vault") || '{}').supabaseUrl,
            isSystemDefault: !!SYSTEM_KEYS.supabaseAccessToken,
            usageUrl: "https://supabase.com/dashboard"
        },
        {
            id: 'gemini',
            title: "Gemini Intelligence",
            description: "Large Language Model integration for data analysis and code generation.",
            icon: Cpu,
            color: "bg-blue-500",
            isConnected: !!localStorage.getItem("aether_sovereign_vault") && !!JSON.parse(localStorage.getItem("aether_sovereign_vault") || '{}').geminiKey,
            isSystemDefault: !!SYSTEM_KEYS.geminiKey,
            usageUrl: "https://aistudio.google.com/app/apikey"
        },
        {
            id: 'google',
            title: "Google Workspace",
            description: "Calendar and drive synchronization for project scheduling and assets.",
            icon: CalendarIcon,
            color: "bg-yellow-500",
            isConnected: !!localStorage.getItem("aether_sovereign_vault") && !!JSON.parse(localStorage.getItem("aether_sovereign_vault") || '{}').googleToken,
            isSystemDefault: false,
            usageUrl: "https://console.cloud.google.com/"
        }
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <header className="flex flex-col items-center text-center space-y-4">
                <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 cosmic-glow">
                    <Shield className="w-8 h-8 text-purple-400" />
                </div>
                <div className="space-y-1">
                    <h1 className="text-5xl font-bold text-white tracking-tight">Integration <span className="text-cosmic-gradient">Hub</span></h1>
                    <p className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed font-medium">Manage your cryptographic connections. All tokens are stored in your sovereign local vault.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {integrations.map(int => (
                    <IntegrationCard
                        key={int.id}
                        {...int}
                        onConnect={() => setEditingIntegration(int.id)}
                    />
                ))}
            </div>

            {/* Modal for Connection */}
            <AnimatePresence>
                {editingIntegration && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="w-full max-w-xl cosmic-glass border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(139,92,246,0.3)]"
                        >
                            <div className="p-10 space-y-8">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <h2 className="text-2xl font-bold text-white uppercase tracking-tight">
                                            {integrations.find(i => i.id === editingIntegration)?.title} <span className="text-brand">Protocol</span>
                                        </h2>
                                        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Identify yourself to the mesh</p>
                                    </div>
                                    <button
                                        onClick={() => setEditingIntegration(null)}
                                        className="p-3 hover:bg-white/5 rounded-2xl transition-colors text-slate-500"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    {editingIntegration === 'github' && (
                                        <>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Personal Access Token</label>
                                                <input
                                                    type="password"
                                                    value={formData.githubToken}
                                                    onChange={e => setFormData({ ...formData, githubToken: e.target.value })}
                                                    className="w-full bg-[#050506]/60 border border-white/5 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-purple-400/50 transition-all font-mono"
                                                    placeholder="ghp_xxxxxxxxxxxx"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Default Repository Scope</label>
                                                <input
                                                    type="text"
                                                    value={formData.githubRepo}
                                                    onChange={e => setFormData({ ...formData, githubRepo: e.target.value })}
                                                    className="w-full bg-[#050506]/60 border border-white/5 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-purple-400/50 transition-all"
                                                    placeholder="owner/repo"
                                                />
                                            </div>
                                        </>
                                    )}

                                    {editingIntegration === 'supabase' && (
                                        <>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Supabase URL</label>
                                                <input
                                                    type="text"
                                                    value={formData.supabaseUrl}
                                                    onChange={e => setFormData({ ...formData, supabaseUrl: e.target.value })}
                                                    className="w-full bg-[#050506]/60 border border-white/5 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-emerald-400/50 transition-all"
                                                    placeholder="https://xyz.supabase.co"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Anon Key</label>
                                                <input
                                                    type="password"
                                                    value={formData.supabaseAnonKey}
                                                    onChange={e => setFormData({ ...formData, supabaseAnonKey: e.target.value })}
                                                    className="w-full bg-[#050506]/60 border border-white/5 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-emerald-400/50 transition-all font-mono"
                                                    placeholder="eyJhbG..."
                                                />
                                            </div>
                                        </>
                                    )}

                                    {editingIntegration === 'gemini' && (
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Gemini API Key</label>
                                            <input
                                                type="password"
                                                value={formData.geminiKey}
                                                onChange={e => setFormData({ ...formData, geminiKey: e.target.value })}
                                                className="w-full bg-[#050506]/60 border border-white/5 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-blue-400/50 transition-all font-mono"
                                                placeholder="AIza..."
                                            />
                                        </div>
                                    )}

                                    {editingIntegration === 'google' && (
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">OAuth Token / API Key</label>
                                            <input
                                                type="password"
                                                value={formData.googleToken}
                                                onChange={e => setFormData({ ...formData, googleToken: e.target.value })}
                                                className="w-full bg-[#050506]/60 border border-white/5 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-yellow-400/50 transition-all font-mono"
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center justify-between pt-4">
                                    <div className="flex items-center gap-2 text-slate-500 text-[9px] font-black uppercase tracking-[0.2em]">
                                        <Shield className="w-3 h-3" /> Encrypted Local Store
                                    </div>
                                    <button
                                        onClick={handleSave}
                                        className="cosmic-button flex items-center gap-2"
                                    >
                                        <CheckCircle2 className="w-4 h-4" /> Save Connection
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showSaved && (
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 100 }}
                        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] px-6 py-3 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-400 text-sm font-bold flex items-center gap-3 backdrop-blur-xl shadow-[0_0_50px_rgba(16,185,129,0.2)]"
                    >
                        <CheckCircle2 className="w-5 h-5" />
                        Sovereign Vault Updated Successfully
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
