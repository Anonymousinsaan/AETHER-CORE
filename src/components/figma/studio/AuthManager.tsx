import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Users,
    Mail,
    Shield,
    ShieldCheck,
    UserPlus,
    Search,
    MoreVertical,
    ShieldAlert,
    Lock,
    Key,
    Activity,
    Globe,
    Fingerprint,
    ChevronRight,
    Zap,
    X,
    CheckCircle2,
    Share2,
    Database,
    Clock,
    ShieldOff,
    Settings2
} from "lucide-react";
import { useVault } from "../../../lib/VaultContext";
import { sovereignBackend } from "../../../lib/sovereignBackend";

export function AuthManager() {
    const { keys } = useVault();
    const [users, setUsers] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'users' | 'policies' | 'providers' | 'logs'>('users');
    const [isInviteOpen, setIsInviteOpen] = useState(false);

    useEffect(() => {
        async function fetchUsers() {
            setIsLoading(true);
            try {
                const result = await sovereignBackend.listUsers();
                const users = Array.isArray(result) ? result : [];
                setUsers(users.map((u: any) => ({
                    email: u.email || "Unknown node",
                    role: u.role || "Operator",
                    last_sign_in: u.last_sign_in_at ? new Date(u.last_sign_in_at).toLocaleDateString() : "Just now",
                    status: u.verified ? "Synced" : "Pending",
                    id: u.id
                })));
            } catch (err) {
                console.error("[PB] Auth fetch error:", err);
            } finally {
                setIsLoading(false);
            }
        }
        fetchUsers();
    }, [keys]);

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-space-black/40 backdrop-blur-xl">
                <div>
                    <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                        <Fingerprint className="w-5 h-5 text-sovereign-purple" />
                        Identity Intelligence
                    </h2>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Mesh Sovereignty · OAuth Protocol 5.2</p>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex bg-space-black/40 p-1 rounded-xl border border-glass-border">
                        <TabButton active={activeTab === 'users'} onClick={() => setActiveTab('users')} label="Identities" />
                        <TabButton active={activeTab === 'policies'} onClick={() => setActiveTab('policies')} label="Policies" />
                        <TabButton active={activeTab === 'providers'} onClick={() => setActiveTab('providers')} label="Providers" />
                        <TabButton active={activeTab === 'logs'} onClick={() => setActiveTab('logs')} label="Audit" />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsInviteOpen(true)}
                        className="flex items-center gap-2 sovereign-gradient text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg shadow-sovereign-purple/20"
                    >
                        <UserPlus className="w-4 h-4" />
                        Invite Node
                    </motion.button>
                </div>
            </div>

            <div className="flex-1 overflow-hidden relative">
                <AnimatePresence mode="wait">
                    {activeTab === 'users' && (
                        <motion.div
                            key="users"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="h-full flex flex-col p-8 custom-scrollbar"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="flex-1 relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="Analyze identity pool..."
                                        className="w-full bg-space-black/40 border border-glass-border rounded-xl pl-12 pr-4 py-3 text-xs focus:border-sovereign-purple/50 outline-none transition-all"
                                    />
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 bg-space-black/60 rounded-xl border border-glass-border text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                                    <Users className="w-3.5 h-3.5" />
                                    {users.length} Nodes
                                </div>
                            </div>

                            <div className="grid gap-4 overflow-auto custom-scrollbar pr-2">
                                {users.map((user, i) => (
                                    <motion.div
                                        key={user.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="glass-surface p-5 rounded-2xl border border-glass-border hover:border-sovereign-purple/30 group transition-all flex items-center justify-between"
                                    >
                                        <div className="flex items-center gap-5">
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sovereign-purple via-black to-black p-px shadow-xl group-hover:shadow-sovereign-purple/20 transition-all">
                                                <div className="w-full h-full bg-black rounded-2xl flex items-center justify-center font-mono font-black text-foreground">
                                                    {user.email[0].toUpperCase()}
                                                </div>
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3 mb-1">
                                                    <span className="text-sm font-black tracking-tight text-foreground">{user.email}</span>
                                                    <span className={`text-[8px] px-2 py-0.5 rounded-full uppercase tracking-widest font-black ${user.status === 'Verified' || user.status === 'Synced'
                                                        ? 'bg-sovereign-teal/20 text-sovereign-teal border border-sovereign-teal/30'
                                                        : 'bg-sovereign-purple/20 text-sovereign-purple border border-sovereign-purple/30'
                                                        }`}>
                                                        {user.status}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
                                                    <span className="flex items-center gap-1.5"><Shield className="w-3 h-3 text-sovereign-purple" /> {user.role}</span>
                                                    <span className="w-1 h-1 rounded-full bg-glass-border" />
                                                    <span className="flex items-center gap-1.5"><Activity className="w-3 h-3" /> Last Active: {user.last_sign_in}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <button className="p-2.5 text-muted-foreground hover:text-sovereign-purple transition-all bg-space-black/60 rounded-xl border border-glass-border hover:border-sovereign-purple/30">
                                                <ShieldCheck className="w-4 h-4" />
                                            </button>
                                            <button className="p-2.5 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-all">
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'providers' && (
                        <motion.div
                            key="providers"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="h-full p-8 overflow-auto custom-scrollbar"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <ProviderCard name="GitHub" status="Enabled" icon={<Globe className="w-5 h-5 text-white" />} />
                                <ProviderCard name="Google" status="Enabled" icon={<Zap className="w-5 h-5 text-sovereign-purple" />} />
                                <ProviderCard name="GitLab" status="Disabled" icon={<Share2 className="w-5 h-5 text-orange-400" />} />
                                <ProviderCard name="Discord" status="Disabled" icon={<Activity className="w-5 h-5 text-blue-400" />} />
                                <ProviderCard name="Apple" status="Enabled" icon={<Shield className="w-5 h-5 text-gray-400" />} />
                                <ProviderCard name="Azure AD" status="Disabled" icon={<Database className="w-5 h-5 text-blue-600" />} />
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'logs' && (
                        <motion.div
                            key="logs"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="h-full p-8"
                        >
                            <div className="glass-surface border border-glass-border rounded-3xl overflow-hidden shadow-2xl bg-space-black/20">
                                <table className="w-full text-left border-collapse font-mono">
                                    <thead>
                                        <tr className="bg-space-black/60 border-b border-glass-border">
                                            <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-muted-foreground whitespace-nowrap">Timestamp</th>
                                            <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-muted-foreground whitespace-nowrap">Identity</th>
                                            <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-muted-foreground whitespace-nowrap">Event Protocol</th>
                                            <th className="px-6 py-4 text-[9px] uppercase tracking-widest text-muted-foreground whitespace-nowrap">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-glass-border/30">
                                        <AuditRow time="2026-03-19 14:22:10" user="admin@aether.mesh" event="POLICY_REVISION" status="SUCCESS" />
                                        <AuditRow time="2026-03-19 13:45:02" user="node_7721_v" event="IDENTITY_SYNC" status="SUCCESS" />
                                        <AuditRow time="2026-03-19 12:10:55" user="guest_mesh_09" event="UNAUTHORIZED_ACCESS" status="BLOCKED" color="text-red-400" />
                                        <AuditRow time="2026-03-19 11:30:20" user="admin@aether.mesh" event="PROVIDER_ROTATION" status="SUCCESS" />
                                        <AuditRow time="2026-03-19 09:15:44" user="node_alpha_primus" event="MESH_HANDSHAKE" status="INITIATED" />
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Invite Modal Overlay */}
            <AnimatePresence>
                {isInviteOpen && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center p-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsInviteOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-lg glass-surface p-10 rounded-[2.5rem] border border-glass-border shadow-2xl bg-space-black/60 overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 sovereign-gradient opacity-50" />
                            <button
                                onClick={() => setIsInviteOpen(false)}
                                className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="w-20 h-20 rounded-[1.5rem] bg-sovereign-purple/10 flex items-center justify-center border border-sovereign-purple/20 mb-8 mx-auto">
                                <UserPlus className="w-10 h-10 text-sovereign-purple" />
                            </div>

                            <h3 className="text-2xl font-black font-mono text-center uppercase tracking-[0.2em] mb-4">Invite New Node</h3>
                            <p className="text-[10px] text-muted-foreground text-center uppercase tracking-[0.2em] mb-10 opacity-70">
                                Generate a secure sovereign mesh invitation link.
                            </p>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest mb-2 block ml-1">Identity Endpoint</label>
                                    <input
                                        type="email"
                                        placeholder="address@sovereign.mesh"
                                        className="w-full bg-black/40 border border-glass-border rounded-2xl px-6 py-4 text-sm font-mono focus:border-sovereign-purple/50 outline-none transition-all shadow-inner"
                                    />
                                </div>
                                <div>
                                    <label className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest mb-2 block ml-1">Protocol Authority</label>
                                    <select className="w-full bg-black/40 border border-glass-border rounded-2xl px-6 py-4 text-sm font-mono focus:border-sovereign-purple/50 outline-none transition-all appearance-none cursor-pointer">
                                        <option className="bg-space-black">Operator</option>
                                        <option className="bg-space-black">Sentinel</option>
                                        <option className="bg-space-black">Validator</option>
                                    </select>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(139, 92, 246, 0.4)" }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-5 sovereign-gradient text-white rounded-2xl font-black uppercase tracking-[0.4em] text-[10px] shadow-2xl flex items-center justify-center gap-4 mt-12 transition-all"
                            >
                                <Zap className="w-4 h-4" />
                                TRANSMIT INVITE
                            </motion.button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Footer / Stats */}
            <div className="h-12 border-t border-glass-border bg-space-black/80 backdrop-blur-md flex items-center px-8 justify-between text-[9px] text-muted-foreground font-mono uppercase tracking-[0.2em]">
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse" /> {users.length} Nodes Synchronized</span>
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-sovereign-purple shadow-[0_0_8px_rgba(139,92,246,0.6)]" /> Identity Layer: Hardened</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="opacity-40">Handshake Protocol: V5.2</span>
                    <div className="w-px h-4 bg-glass-border" />
                    <span className="text-sovereign-purple font-black">Secure Mesh</span>
                </div>
            </div>
        </div>
    );
}

function TabButton({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
    return (
        <button
            onClick={onClick}
            className={`
                px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] transition-all
                ${active ? 'bg-sovereign-purple/10 text-foreground shadow-sm shadow-sovereign-purple/10' : 'text-muted-foreground hover:text-foreground'}
            `}
        >
            {label}
        </button>
    );
}

function PolicyCard({ title, table, action, condition, status }: any) {
    return (
        <div className="glass-surface p-6 rounded-3xl border border-glass-border group hover:border-sovereign-teal/30 transition-all bg-gradient-to-br from-white/5 to-transparent shadow-xl">
            <div className="flex items-start justify-between mb-6">
                <div className="p-3 rounded-2xl bg-sovereign-teal/10 border border-sovereign-teal/20 group-hover:bg-sovereign-teal/20 transition-all">
                    <Shield className="w-5 h-5 text-sovereign-teal" />
                </div>
                <div className={`text-[8px] font-black uppercase tracking-[0.2em] px-2 py-1 rounded-md ${status === 'Enabled' ? 'bg-sovereign-teal/20 text-sovereign-teal' : 'bg-sovereign-purple/20 text-sovereign-purple'
                    }`}>
                    {status}
                </div>
            </div>

            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-4 text-foreground group-hover:text-sovereign-teal transition-colors">{title}</h4>

            <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-black/40 rounded-xl border border-glass-border/30">
                    <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest min-w-[60px]">Target</span>
                    <span className="text-[10px] font-mono text-foreground font-black uppercase">{table}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-black/40 rounded-xl border border-glass-border/30">
                    <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest min-w-[60px]">Access</span>
                    <span className="text-[10px] font-mono text-sovereign-teal font-black">{action}</span>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-glass-border/30 font-mono text-[9px] text-muted-foreground leading-relaxed">
                    {condition}
                </div>
            </div>

            <button className="w-full mt-6 py-3 border border-glass-border rounded-xl text-[9px] font-mono uppercase tracking-[0.2em] hover:bg-white/5 transition-all text-muted-foreground hover:text-foreground">
                Revise Protocol
            </button>
        </div>
    );
}

function ProviderCard({ name, status, icon }: any) {
    return (
        <div className="glass-surface p-6 rounded-3xl border border-glass-border group hover:border-sovereign-purple/30 transition-all bg-space-black/40">
            <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-glass-border flex items-center justify-center group-hover:bg-sovereign-purple/10 transition-all shadow-inner">
                    {icon}
                </div>
                <div className={`text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${status === 'Enabled' ? 'bg-sovereign-teal/20 text-sovereign-teal' : 'bg-sovereign-purple/20 text-sovereign-purple'}`}>
                    {status}
                </div>
            </div>
            <h4 className="text-[12px] font-black uppercase tracking-[0.2em] mb-2">{name}</h4>
            <div className="text-[9px] text-muted-foreground font-mono uppercase tracking-widest mb-6">Sovereign OAuth 2.0</div>
            <button className="w-full py-3 bg-white/5 border border-glass-border rounded-xl text-[9px] font-mono uppercase tracking-widest hover:bg-white/10 transition-all group-hover:border-sovereign-purple/20">
                Configure Protocol
            </button>
        </div>
    );
}

function AuditRow({ time, user, event, status, color = "text-sovereign-teal" }: any) {
    return (
        <tr className="border-b border-glass-border/30 hover:bg-white/5 transition-colors group">
            <td className="px-6 py-4 text-[10px] text-muted-foreground font-mono">{time}</td>
            <td className="px-6 py-4 text-[10px] font-bold text-foreground">{user}</td>
            <td className="px-6 py-4 text-[10px] uppercase tracking-widest text-muted-foreground">{event}</td>
            <td className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest ${color}`}>{status}</td>
        </tr>
    );
}
