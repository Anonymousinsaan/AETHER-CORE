import { motion } from "motion/react";
import { Shield, Wifi, WifiOff } from "lucide-react";

interface MeshNode {
  id: string;
  name: string;
  status: "active" | "syncing" | "offline";
  lastSync: string;
}

export function MeshSyncVisualization() {
  const nodes: MeshNode[] = [
    { id: "1", name: "Desktop", status: "active", lastSync: "Just now" },
    { id: "2", name: "Laptop", status: "syncing", lastSync: "2m ago" },
    { id: "3", name: "Server", status: "active", lastSync: "1m ago" },
  ];

  return (
    <div className="glass-surface rounded-xl p-6 mt-6">
      <div className="flex items-center gap-3 mb-6">
        <Shield className="w-5 h-5 text-sovereign-purple" />
        <h3 className="font-mono uppercase tracking-wider">Mesh Synchronization</h3>
      </div>

      <div className="relative h-48 flex items-center justify-center">
        {/* Center Hub */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-16 h-16 rounded-full bg-sovereign-purple/20 border-2 border-sovereign-purple flex items-center justify-center"
        >
          <Shield className="w-6 h-6 text-sovereign-purple" />
        </motion.div>

        {/* Nodes */}
        {nodes.map((node, index) => {
          const angle = (index * 120) * (Math.PI / 180);
          const x = Math.cos(angle) * 80;
          const y = Math.sin(angle) * 80;

          return (
            <motion.div
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.2 }}
              className="absolute"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {/* Connection Line */}
              <svg
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ width: '200px', height: '200px', zIndex: -1 }}
              >
                <motion.line
                  x1="100"
                  y1="100"
                  x2={100 - x}
                  y2={100 - y}
                  stroke={node.status === "syncing" ? "#14b8a6" : "rgba(139, 92, 246, 0.3)"}
                  strokeWidth="2"
                  strokeDasharray={node.status === "syncing" ? "5,5" : "0"}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                />
              </svg>

              {/* Node */}
              <div className={`
                w-12 h-12 rounded-xl flex items-center justify-center
                ${node.status === "active" 
                  ? "bg-sovereign-teal/20 border-2 border-sovereign-teal" 
                  : node.status === "syncing"
                  ? "bg-sovereign-blue/20 border-2 border-sovereign-blue animate-pulse"
                  : "bg-gray-500/20 border-2 border-gray-500"
                }
              `}>
                {node.status === "offline" ? (
                  <WifiOff className="w-5 h-5 text-gray-500" />
                ) : (
                  <Wifi className={`w-5 h-5 ${
                    node.status === "active" ? "text-sovereign-teal" : "text-sovereign-blue"
                  }`} />
                )}
              </div>

              {/* Label */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
                <div className="text-xs font-mono">{node.name}</div>
                <div className="text-xs text-muted-foreground">{node.lastSync}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Status Bar */}
      <div className="mt-12 pt-4 border-t border-glass-border flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-sovereign-teal" />
            <span className="text-muted-foreground">Active</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-sovereign-blue animate-pulse" />
            <span className="text-muted-foreground">Syncing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-gray-500" />
            <span className="text-muted-foreground">Offline</span>
          </div>
        </div>
        <div className="text-muted-foreground">
          Reed-Solomon: <span className="text-sovereign-teal font-mono">98.7%</span>
        </div>
      </div>
    </div>
  );
}
