import { motion, AnimatePresence } from "framer-motion";
import {
    X, User, Shield, Lock, ExternalLink,
    Mail, Zap, ChevronRight, Cpu, Globe, Database, Hash
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import SovereignNexus, { NexusIdentity } from "../../lib/identity/SovereignNexus";
import { useState, useEffect } from "react";

interface UserProfilePanelProps {
    isOpen: boolean;
    onClose: () => void;
}

export function UserProfilePanel({ isOpen, onClose }: UserProfilePanelProps) {
    const navigate = useNavigate();
    const [identity, setIdentity] = useState<NexusIdentity | null>(SovereignNexus.getIdentity());

    useEffect(() => {
        const interval = setInterval(() => {
            setIdentity(SovereignNexus.getIdentity());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleNavigateVault = () => {
        navigate("/vault");
        onClose();
    };

    if (!identity) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    {/* Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: -20, scale: 0.96 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -20, scale: 0.96 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="fixed left-24 bottom-6 z-50 w-80 bg-space-black border border-glass-border rounded-3xl shadow-2xl shadow-black/80 overflow-hidden"
                    >
                        {/* Tactical Header */}
                        <div className="p-6 bg-gradient-to-br from-sovereign-teal/10 via-transparent to-royal-blue/10 border-b border-glass-border relative">
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-foreground transition-all"
                            >
                                <X className="w-4 h-4" />
                            </button>

                            <div className="flex flex-col items-center text-center space-y-4">
                                {/* Nexus Avatar */}
                                <div className="relative">
                                    <div className="w-20 h-20 rounded-2xl bg-sovereign-teal/10 border border-sovereign-teal/30 flex items-center justify-center relative overflow-hidden group">
                                        <User className="w-10 h-10 text-sovereign-teal" />
                                        <div className="absolute inset-0 bg-sovereign-teal/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-lg border-2 border-space-black flex items-center justify-center">
                                        <Zap className="w-3.5 h-3.5 text-black" />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <h3 className="text-sm font-black uppercase tracking-[0.2em]">{identity.alias}</h3>
                                    <p className="text-[10px] font-mono text-royal-blue uppercase tracking-widest opacity-70">Sovereign Identity Active</p>
                                </div>
                            </div>
                        </div>

                        {/* Shadow Web Credentials */}
                        <div className="p-5 space-y-4">
                            <div>
                                <p className="text-[9px] uppercase tracking-[0.2em] font-black text-slate-500 mb-3 ml-1">Universal Identity</p>
                                <div className="space-y-2">
                                    <IdentityRow icon={Hash} label="AE_ID" value={identity.aeId} accent />
                                    <IdentityRow icon={User} label="Handle" value={identity.handle} />
                                    <IdentityRow icon={Mail} label="Gmail Anchor" value={identity.gmail} />
                                </div>
                            </div>

                            {/* Device Mesh */}
                            <div>
                                <p className="text-[9px] uppercase tracking-[0.2em] font-black text-slate-500 mb-3 ml-1">Sovereign Device Mesh</p>
                                <div className="bg-white/5 rounded-2xl p-4 border border-glass-border space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Cpu className="w-4 h-4 text-sovereign-teal" />
                                            <span className="text-[10px] font-mono text-white/80">PRIMARY_NODE</span>
                                        </div>
                                        <span className="text-[8px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-500 font-bold uppercase tracking-widest">Active</span>
                                    </div>
                                    <div className="text-[9px] font-mono text-slate-500 break-all pl-7">
                                        {identity.hardwareId}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Ecosystem Bridge Actions */}
                        <div className="px-5 pb-5 space-y-2">
                            <ActionButton icon={Database} label="Sync with Shadow Web (GitLab)" onClick={() => {}} />
                            <ActionButton icon={Lock} label="Nexus Security Vault" onClick={handleNavigateVault} />
                            <ActionButton icon={Globe} label="Manifest Galaxy Map" onClick={() => {}} />
                        </div>

                        {/* Nexus Build Footer */}
                        <div className="px-5 py-3 bg-white/[0.02] border-t border-glass-border flex items-center justify-between">
                            <p className="text-[8px] text-slate-600 font-mono italic">AETHER_NEXUS_v5.2_SHADOW</p>
                            <div className="flex gap-1">
                                <div className="w-1 h-1 rounded-full bg-sovereign-teal animate-pulse" />
                                <div className="w-1 h-1 rounded-full bg-sovereign-teal animate-pulse delay-75" />
                                <div className="w-1 h-1 rounded-full bg-sovereign-teal animate-pulse delay-150" />
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

function IdentityRow({ icon: Icon, label, value, accent }: { icon: any; label: string; value: string; accent?: boolean }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-glass-border hover:bg-white/[0.08] transition-all group">
            <div className="flex items-center gap-3">
                <Icon className={`w-3.5 h-3.5 ${accent ? "text-sovereign-teal" : "text-slate-500"}`} />
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
            </div>
            <span className={`text-[10px] font-mono truncate max-w-[140px] ${accent ? "text-sovereign-teal" : "text-white/70"}`}>
                {value}
            </span>
        </div>
    );
}

function ActionButton({ icon: Icon, label, onClick }: { icon: any; label: string; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all group border border-transparent hover:border-glass-border"
        >
            <Icon className="w-4 h-4 group-hover:text-sovereign-teal transition-colors" />
            <span className="text-[10px] font-black uppercase tracking-widest flex-1 text-left">{label}</span>
            <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
        </button>
    );
}
