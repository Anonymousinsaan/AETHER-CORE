import { useState } from "react";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, Globe, Lock, Shield, Database, ExternalLink, Copy, Check } from "lucide-react";
import { useVault } from "../../../lib/VaultContext";

export function Settings() {
    const { keys } = useVault();
    const [copied, setCopied] = useState<string | null>(null);

    const copyToClipboard = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopied(id);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center px-8 bg-space-black/40 backdrop-blur-xl">
                <div>
                    <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                        <SettingsIcon className="w-5 h-5 text-sovereign-purple" />
                        Infrastructure Settings
                    </h2>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Project Configuration & Security</p>
                </div>
            </div>

            <div className="flex-1 overflow-auto p-8 custom-scrollbar max-w-5xl">
                <div className="space-y-8">
                    {/* General Section */}
                    <section>
                        <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground mb-4 flex items-center gap-2">
                            <Globe className="w-4 h-4" /> General Parameters
                        </h3>
                        <div className="glass-surface p-6 rounded-2xl border border-glass-border space-y-6">
                            <SettingRow
                                label="Project Name"
                                value="AETHER_MESH_01"
                            />
                            <SettingRow
                                label="Project Ref"
                                value={keys.supabaseUrl?.split('//')[1].split('.')[0] || "tpqqdpasgihuynwqfenq"}
                                canCopy
                                onCopy={() => copyToClipboard(keys.supabaseUrl?.split('//')[1].split('.')[0] || "", "ref")}
                                isCopied={copied === "ref"}
                            />
                            <SettingRow
                                label="Region"
                                value="AWS - Mumbai (ap-south-1)"
                            />
                        </div>
                    </section>

                    {/* API Keys Section */}
                    <section>
                        <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground mb-4 flex items-center gap-2">
                            <Lock className="w-4 h-4" /> API Configuration
                        </h3>
                        <div className="glass-surface p-6 rounded-2xl border border-glass-border space-y-6">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px] uppercase font-mono text-muted-foreground font-bold">Project URL</span>
                                    {copied === "url" ? <Check className="w-3 h-3 text-sovereign-teal" /> : <button onClick={() => copyToClipboard(keys.supabaseUrl || "", "url")}><Copy className="w-3 h-3 text-muted-foreground hover:text-foreground transition-colors" /></button>}
                                </div>
                                <div className="bg-space-black/50 p-3 rounded-lg border border-glass-border text-xs font-mono truncate">{keys.supabaseUrl}</div>
                            </div>
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px] uppercase font-mono text-muted-foreground font-bold">Anon Public Key</span>
                                    {copied === "anon" ? <Check className="w-3 h-3 text-sovereign-teal" /> : <button onClick={() => copyToClipboard(keys.supabaseAnonKey || "", "anon")}><Copy className="w-3 h-3 text-muted-foreground hover:text-foreground transition-colors" /></button>}
                                </div>
                                <div className="bg-space-black/50 p-3 rounded-lg border border-glass-border text-xs font-mono truncate opacity-30 select-none">••••••••••••••••••••••••••••••••••••••••</div>
                            </div>
                        </div>
                    </section>

                    {/* Security Section */}
                    <section>
                        <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground mb-4 flex items-center gap-2">
                            <Shield className="w-4 h-4" /> Mesh Security
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <motion.div
                                whileHover={{ borderColor: 'rgba(139, 92, 246, 0.4)' }}
                                className="glass-surface p-5 rounded-xl border border-glass-border flex items-center justify-between cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-sovereign-purple/10 flex items-center justify-center">
                                        <Shield className="w-5 h-5 text-sovereign-purple" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium">SSL Enforcement</div>
                                        <div className="text-[10px] text-muted-foreground uppercase">Mandatory Port 443</div>
                                    </div>
                                </div>
                                <div className="w-10 h-5 bg-sovereign-purple/20 rounded-full border border-sovereign-purple/40 relative">
                                    <div className="absolute right-1 top-1 w-3 h-3 bg-sovereign-purple rounded-full shadow-lg" />
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ borderColor: 'rgba(139, 92, 246, 0.4)' }}
                                className="glass-surface p-5 rounded-xl border border-glass-border flex items-center justify-between cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-sovereign-teal/10 flex items-center justify-center">
                                        <Database className="w-5 h-5 text-sovereign-teal" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium">PITR Backups</div>
                                        <div className="text-[10px] text-muted-foreground uppercase">Point-in-time coverage</div>
                                    </div>
                                </div>
                                <ExternalLink className="w-4 h-4 text-muted-foreground" />
                            </motion.div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

function SettingRow({ label, value, canCopy, onCopy, isCopied }: { label: string, value: string, canCopy?: boolean, onCopy?: () => void, isCopied?: boolean }) {
    return (
        <div className="flex items-center justify-between py-2 border-b border-glass-border/30 last:border-0">
            <span className="text-[10px] uppercase font-mono text-muted-foreground tracking-widest">{label}</span>
            <div className="flex items-center gap-3">
                <span className="text-sm font-medium">{value}</span>
                {canCopy && (
                    <button
                        onClick={onCopy}
                        className="p-1 hover:text-sovereign-purple transition-colors"
                    >
                        {isCopied ? <Check className="w-3 h-3 text-sovereign-teal" /> : <Copy className="w-3 h-3 text-muted-foreground" />}
                    </button>
                )}
            </div>
        </div>
    );
}
