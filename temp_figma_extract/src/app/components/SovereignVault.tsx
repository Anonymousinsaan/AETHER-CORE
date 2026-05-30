import { useState } from "react";
import { motion } from "motion/react";
import { Lock, Eye, EyeOff, Key, Github, Database, Shield, CheckCircle, AlertCircle } from "lucide-react";
import { MeshSyncVisualization } from "./MeshSyncVisualization";

interface APIKey {
  id: string;
  name: string;
  service: string;
  icon: React.ComponentType<{ className?: string }>;
  status: "active" | "inactive";
  lastUsed: string;
}

export function SovereignVault() {
  const [showGithubKey, setShowGithubKey] = useState(false);
  const [showSupabaseKey, setShowSupabaseKey] = useState(false);
  const [githubKey, setGithubKey] = useState("ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");
  const [supabaseUrl, setSupabaseUrl] = useState("https://xxxxx.supabase.co");
  const [supabaseKey, setSupabaseKey] = useState("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...");
  const [isLocked, setIsLocked] = useState(true);

  const [apiKeys, setApiKeys] = useState<APIKey[]>([
    {
      id: "1",
      name: "GitHub Personal Access Token",
      service: "GitHub",
      icon: Github,
      status: "active",
      lastUsed: "2 minutes ago",
    },
    {
      id: "2",
      name: "Supabase Project Key",
      service: "Supabase",
      icon: Database,
      status: "active",
      lastUsed: "5 minutes ago",
    },
  ]);

  const handleUnlock = () => {
    // In production, this would connect to Rust keyring crate
    setIsLocked(false);
  };

  const handleSaveKeys = () => {
    // Mock save to local keyring
    alert("Keys encrypted and saved to local keyring");
  };

  return (
    <div className="h-full overflow-y-auto p-8">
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
              Enter your master password to access stored credentials
            </p>

            <input
              type="password"
              placeholder="Master Password"
              className="w-full px-4 py-3 bg-space-gray border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-colors mb-4 font-mono"
            />

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleUnlock}
              className="w-full py-3 sovereign-gradient rounded-lg font-medium flex items-center justify-center gap-2"
            >
              <Key className="w-4 h-4" />
              Unlock Vault
            </motion.button>

            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
              <Shield className="w-4 h-4 text-sovereign-teal" />
              <span>Protected by OS-level keyring</span>
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Security Status */}
          <div className="glass-surface rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse" />
              <span className="text-sm font-mono">Vault Unlocked</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-sovereign-teal" />
                <span>AES-256 Encrypted</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-sovereign-teal" />
                <span>Local Storage Only</span>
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
          <div className="grid grid-cols-2 gap-4">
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
                        <h3 className="text-sm font-mono">{key.name}</h3>
                        <p className="text-xs text-muted-foreground">{key.service}</p>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-mono ${
                      key.status === "active" 
                        ? "bg-sovereign-teal/20 text-sovereign-teal" 
                        : "bg-gray-500/20 text-gray-500"
                    }`}>
                      {key.status}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mb-1">Last used</div>
                  <div className="text-sm font-mono">{key.lastUsed}</div>
                </motion.div>
              );
            })}
          </div>

          {/* GitHub Configuration */}
          <div className="glass-surface rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Github className="w-5 h-5 text-sovereign-purple" />
              <h3 className="font-mono uppercase tracking-wider">GitHub Integration</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Personal Access Token</label>
                <div className="relative">
                  <input
                    type={showGithubKey ? "text" : "password"}
                    value={githubKey}
                    onChange={(e) => setGithubKey(e.target.value)}
                    className="w-full px-4 py-3 pr-12 bg-space-gray border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-colors font-mono text-sm"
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
                <p className="text-xs text-muted-foreground mt-2">
                  Used for: Commits, Deployments, Issue tracking
                </p>
              </div>
            </div>
          </div>

          {/* Supabase Configuration */}
          <div className="glass-surface rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Database className="w-5 h-5 text-sovereign-purple" />
              <h3 className="font-mono uppercase tracking-wider">Supabase Integration</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Project URL</label>
                <input
                  type="text"
                  value={supabaseUrl}
                  onChange={(e) => setSupabaseUrl(e.target.value)}
                  className="w-full px-4 py-3 bg-space-gray border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-colors font-mono text-sm"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Anon Public Key</label>
                <div className="relative">
                  <input
                    type={showSupabaseKey ? "text" : "password"}
                    value={supabaseKey}
                    onChange={(e) => setSupabaseKey(e.target.value)}
                    className="w-full px-4 py-3 pr-12 bg-space-gray border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-colors font-mono text-sm"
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
                <p className="text-xs text-muted-foreground mt-2">
                  Used for: Database operations, Real-time subscriptions
                </p>
              </div>
            </div>
          </div>

          {/* Mesh Sync Visualization */}
          <MeshSyncVisualization />

          {/* Save Actions */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <AlertCircle className="w-4 h-4" />
              <span>All keys are encrypted and stored locally on your device</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSaveKeys}
              className="px-6 py-3 sovereign-gradient rounded-lg font-medium flex items-center gap-2"
            >
              <Shield className="w-4 h-4" />
              Save to Keyring
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}