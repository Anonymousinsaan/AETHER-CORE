import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Zap } from "lucide-react";

const shortcuts = [
  { keys: ["Ctrl", "1"], action: "Command Center" },
  { keys: ["Ctrl", "2"], action: "Data Studio" },
  { keys: ["Ctrl", "3"], action: "IDE Room" },
  { keys: ["Ctrl", "4"], action: "Vault" },
  { keys: ["Ctrl", "K"], action: "Command Palette" },
  { keys: ["Ctrl", "P"], action: "Toggle Pulse Feed" },
];

export function KeyboardShortcutsModal() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "/") {
        e.preventDefault();
        setIsVisible(!isVisible);
      }
      if (e.key === "Escape") {
        setIsVisible(false);
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isVisible]);

  return (
    <>
      {/* Floating Shortcut Hint */}
      {!isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          onClick={() => setIsVisible(true)}
          className="fixed bottom-16 right-6 px-3 py-2 glass-surface rounded-lg text-xs font-mono flex items-center gap-2 hover:bg-space-gray/50 transition-colors z-40"
        >
          <Zap className="w-3 h-3 text-sovereign-purple" />
          <span className="text-muted-foreground">Shortcuts</span>
          <kbd className="px-1.5 py-0.5 bg-space-gray border border-glass-border rounded">Ctrl /</kbd>
        </motion.button>
      )}

      <AnimatePresence>
        {isVisible && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsVisible(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-96"
            >
              <div className="glass-surface rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-sovereign-purple" />
                    <h3 className="font-mono uppercase tracking-wider">Keyboard Shortcuts</h3>
                  </div>
                  <button
                    onClick={() => setIsVisible(false)}
                    className="p-1 hover:bg-space-gray rounded transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  {shortcuts.map((shortcut, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-3 bg-space-gray/30 rounded-lg"
                    >
                      <span className="text-sm text-foreground/80">{shortcut.action}</span>
                      <div className="flex gap-1">
                        {shortcut.keys.map((key, i) => (
                          <kbd
                            key={i}
                            className="px-2 py-1 bg-space-gray border border-glass-border rounded text-xs font-mono"
                          >
                            {key}
                          </kbd>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-glass-border text-center text-xs text-muted-foreground">
                  Press <kbd className="px-1.5 py-0.5 bg-space-gray border border-glass-border rounded font-mono">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 bg-space-gray border border-glass-border rounded font-mono">/</kbd> to toggle
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}