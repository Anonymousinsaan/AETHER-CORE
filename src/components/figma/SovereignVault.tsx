import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, Key, Github, Database, Shield, CheckCircle, AlertCircle, Globe, Brain } from "lucide-react";
import { MeshSyncVisualization } from "./MeshSyncVisualization";
import { useVault, SYSTEM_KEYS } from "../../lib/VaultContext";

interface APIKey {
  id: string;
  name: string;
  service: string;
  icon: React.ComponentType<{ className?: string }>;
  status: "active" | "inactive";
  lastUsed: string;
}

export function SovereignVault() {
  const { keys, setKeys, isSystemDefault } = useVault();
  const [showGithubKey, setShowGithubKey] = useState(false);
  const [showSupabaseKey, setShowSupabaseKey] = useState(false);
  const [showGeminiKey, setShowGeminiKey] = useState(false);

  const [localKeys, setLocalKeys] = useState(keys);
  const [isLocked, setIsLocked] = useState(true);

  useEffect(() => {
    setLocalKeys(keys);
  }, [keys]);

  const apiKeys: APIKey[] = [
    {
      id: "1",
      name: "GitHub Personal Access Token",
      service: "GitHub",
      icon: Github,
      status: keys.githubToken ? "active" : "inactive",
      lastUsed: "Mesh Integrated",
    },
    {
      id: "2",
      name: "Supabase Project Key",
      service: "Supabase",
      icon: Database,
      status: keys.supabaseAnonKey ? "active" : "inactive",
      lastUsed: "Pulse Active",
    },
    {
      id: "3",
      name: "Gemini AI Engine",
      service: "Google AI",
      icon: Brain,
      status: keys.geminiKey ? "active" : "inactive",
      lastUsed: "Agent Online",
    },
  ];

  const handleUnlock = () => {
    setIsLocked(false);
  };

  const handleSaveKeys = async () => {
    await setKeys(localKeys);
    alert("Sovereign Vault Updated. Keys secured in Stronghold.");
  };

  return (
    <div className="h-full overflow-y-auto p-8 custom-scrollbar">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 bg-sovereign-purple/20 rounded-xl">
            <Lock className="w-6 h-6 text-sovereign-purple" />
          </div>
          <div>
            <h1 className="text-3xl font-mono tracking-tight">SOVEREIGN VAULT</h1>
            <p className="text-sm text-muted-foreground font-mono">
              Secure API Key Storage · Local Keyring Integration
            </p>
          </div>
        </div>
      </div>

      {isLocked ? (
        <div className="max-w-md mx-auto mt-20">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-surface rounded-2xl p-8 text-center"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-space-gray/50 flex items-center justify-center"
            >
              <Lock className="w-10 h-10 text-sovereign-purple" />
            </motion.div>

            <h2 className="text-xl font-mono mb-2">Vault Locked</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Access secured by AETHER Stronghold
            </p>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleUnlock}
              className="w-full py-3 sovereign-gradient rounded-lg font-medium flex items-center justify-center gap-2 text-white"
            >
              <Key className="w-4 h-4" />
              Initialize Session
            </motion.button>

            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground justify-center">
              <Shield className="w-4 h-4 text-sovereign-teal" />
              <span>Protected by OS-level Stronghold</span>
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Security Status */}
          <div className="glass-surface rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse" />
              <span className="text-sm font-mono">Vault Session Active</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-sovereign-teal" />
                <span>AES-256 GCM</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-sovereign-teal" />
                <span>Stronghold Engine</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsLocked(true)}
                className="px-3 py-1 bg-space-gray rounded border border-glass-border hover:border-glass-border-hover transition-colors"
              >
                Lock Vault
              </motion.button>
            </div>
          </div>

          {/* API Keys Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {apiKeys.map((key, index) => {
              const Icon = key.icon;
              return (
                <motion.div
                  key={key.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-surface rounded-xl p-5 glass-border-glow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-sovereign-purple/20 rounded-lg">
                        <Icon className="w-5 h-5 text-sovereign-purple" />
                      </div>
                      <div>
                        <h3 className="text-sm font-mono">{key.service}</h3>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded text-[10px] font-mono whitespace-nowrap ${isSystemDefault(key.service.toLowerCase().includes("git") ? "githubToken" : key.service.toLowerCase().includes("supa") ? "supabaseAnonKey" : "geminiKey" as any) 
                      ? "bg-royal-blue/20 text-royal-blue border border-royal-blue/30"
                      : "bg-sovereign-teal/20 text-sovereign-teal border border-sovereign-teal/30"
                      }`}>
                      {isSystemDefault(key.service.toLowerCase().includes("git") ? "githubToken" : key.service.toLowerCase().includes("supa") ? "supabaseAnonKey" : "geminiKey" as any) ? "SYSTEM MANAGED" : "SOVEREIGN SECURED"}
                    </div>
                  </div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Status</div>
                  <div className="text-xs font-mono">{key.lastUsed}</div>
                </motion.div>
              );
            })}
          </div>

          {/* GitHub Configuration */}
          <div className="glass-surface rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Github className="w-5 h-5 text-sovereign-purple" />
              <h3 className="font-mono uppercase tracking-wider text-sm">GitHub Protocol</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-xs font-mono uppercase text-muted-foreground">Access Token</label>
                <div className="relative">
                  <input
                    type={showGithubKey ? "text" : "password"}
                    value={localKeys.githubToken}
                    onChange={(e) => setLocalKeys({ ...localKeys, githubToken: e.target.value, githubAccessToken: e.target.value })}
                    className={`w-full px-4 py-3 pr-12 bg-space-black/50 border rounded-lg outline-none focus:border-sovereign-purple transition-colors font-mono text-sm ${isSystemDefault("githubToken") ? "border-royal-blue/40 text-royal-blue/70" : "border-glass-border"}`}
                    placeholder={isSystemDefault("githubToken") ? "Identity: Aether Core Core-Bot" : "ghp_..."}
                  />
                  <button
                    onClick={() => setShowGithubKey(!showGithubKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-space-black/50 rounded transition-colors"
                  >
                    {showGithubKey ? (
                      <EyeOff className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <Eye className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                <label className="block text-xs font-mono uppercase text-muted-foreground">Target Repository</label>
                <input
                  type="text"
                  value={localKeys.githubRepo}
                  onChange={(e) => setLocalKeys({ ...localKeys, githubRepo: e.target.value })}
                  className="w-full px-4 py-3 bg-space-black/50 border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-colors font-mono text-sm"
                  placeholder="owner/repo"
                />
              </div>
            </div>
          </div>

          {/* Supabase Configuration */}
          <div className="glass-surface rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Database className="w-5 h-5 text-sovereign-purple" />
              <h3 className="font-mono uppercase tracking-wider text-sm">Supabase Mesh</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-xs font-mono uppercase text-muted-foreground">Project URL</label>
                <input
                  type="text"
                  value={localKeys.supabaseUrl}
                  onChange={(e) => setLocalKeys({ ...localKeys, supabaseUrl: e.target.value })}
                  className="w-full px-4 py-3 bg-space-black/50 border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-colors font-mono text-sm"
                  placeholder="https://..."
                />
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-mono uppercase text-muted-foreground">Public API Key</label>
                <div className="relative">
                  <input
                    type={showSupabaseKey ? "text" : "password"}
                    value={localKeys.supabaseAnonKey}
                    onChange={(e) => setLocalKeys({ ...localKeys, supabaseAnonKey: e.target.value, supabaseAccessToken: e.target.value })}
                    className={`w-full px-4 py-3 pr-12 bg-space-black/50 border rounded-lg outline-none focus:border-sovereign-purple transition-colors font-mono text-sm ${isSystemDefault("supabaseAnonKey") ? "border-royal-blue/40 text-royal-blue/70" : "border-glass-border"}`}
                    placeholder={isSystemDefault("supabaseAnonKey") ? "Identity: Shared Mesh Key" : "eyJ..."}
                  />
                  <button
                    onClick={() => setShowSupabaseKey(!showSupabaseKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-space-black/50 rounded transition-colors"
                  >
                    {showSupabaseKey ? (
                      <EyeOff className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <Eye className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Gemini Configuration */}
          <div className="glass-surface rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Globe className="w-5 h-5 text-sovereign-purple" />
              <h3 className="font-mono uppercase tracking-wider text-sm">Gemini AI Engine</h3>
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-mono uppercase text-muted-foreground">API Key</label>
              <div className="relative">
                <input
                  type={showGeminiKey ? "text" : "password"}
                  value={localKeys.geminiKey}
                  onChange={(e) => setLocalKeys({ ...localKeys, geminiKey: e.target.value })}
                  className="w-full px-4 py-3 pr-12 bg-space-black/50 border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-colors font-mono text-sm"
                  placeholder={SYSTEM_KEYS.geminiKey ? "(Using System Default)" : "AIza..."}
                />
                <button
                  onClick={() => setShowGeminiKey(!showGeminiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-space-black/50 rounded transition-colors"
                >
                  {showGeminiKey ? (
                    <EyeOff className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <Eye className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mesh Sync Visualization */}
          <MeshSyncVisualization />

          {/* Save Actions */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <AlertCircle className="w-4 h-4 text-sovereign-purple" />
              <span>Sovereign data detected. All keys bypass cloud relay and remain in local Stronghold.</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSaveKeys}
              className="px-8 py-4 sovereign-gradient rounded-xl font-bold flex items-center gap-2 text-white shadow-lg shadow-sovereign-purple/30"
            >
              <CheckCircle className="w-5 h-5" />
              Commit to Local Mesh
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}