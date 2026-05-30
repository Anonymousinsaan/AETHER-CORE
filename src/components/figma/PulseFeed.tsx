import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, AlertCircle, CheckCircle, Info } from "lucide-react";

interface PulseMessage {
  id: string;
  agent: string;
  message: string;
  type: "success" | "info" | "warning";
  timestamp: Date;
  thread?: string;
}

export function PulseFeed() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<PulseMessage[]>([
    {
      id: "1",
      agent: "Vesper",
      message: "Binary integrity check complete. All systems operational.",
      type: "success",
      timestamp: new Date(Date.now() - 120000),
    },
    {
      id: "2",
      agent: "Atlas",
      message: "Local vector database synchronized. 2,347 embeddings indexed.",
      type: "info",
      timestamp: new Date(Date.now() - 60000),
    },
    {
      id: "3",
      agent: "Cipher",
      message: "Reed-Solomon mesh: 98.7% redundancy achieved.",
      type: "success",
      timestamp: new Date(Date.now() - 30000),
    },
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case "success": return <CheckCircle className="w-4 h-4 text-sovereign-teal" />;
      case "warning": return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default: return <Info className="w-4 h-4 text-sovereign-blue" />;
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div className="fixed bottom-0 left-20 right-0 z-50">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "320px", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="glass-surface border-t border-glass-border overflow-hidden"
          >
            <div className="h-full flex flex-col p-4">
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-sovereign-purple" />
                  <h3 className="text-sm font-mono uppercase tracking-wider">Pulse Feed</h3>
                  <span className="text-xs text-muted-foreground">({messages.length})</span>
                </div>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="p-1 hover:bg-space-gray rounded transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-2">
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="p-3 bg-space-gray/50 rounded-lg border border-glass-border hover:border-glass-border-hover transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      {getIcon(msg.type)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="text-xs font-mono text-sovereign-purple font-medium">
                            {msg.agent}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatTime(msg.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-foreground/90">{msg.message}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Bar */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full h-10 glass-surface border-t border-glass-border flex items-center justify-center gap-2 hover:bg-space-gray/30 transition-colors group"
        whileHover={{ y: -2 }}
      >
        <MessageSquare className="w-4 h-4 text-sovereign-purple" />
        <span className="text-xs font-mono uppercase tracking-wider">
          {isExpanded ? "Hide" : "Show"} Pulse Feed
        </span>
        <div className="flex gap-1">
          {messages.slice(0, 3).map((msg, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-sovereign-teal animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </motion.button>
    </div>
  );
}
