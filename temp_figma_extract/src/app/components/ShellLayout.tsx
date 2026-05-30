import { Outlet } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { SovereignSidebar } from "./SovereignSidebar";
import { PulseFeed } from "./PulseFeed";
import { KeyboardShortcutsModal } from "./KeyboardShortcutsModal";
import { useEffect } from "react";

export function ShellLayout() {
  useEffect(() => {
    // Force dark mode for Space Cockpit aesthetic
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0a0a0f] text-foreground flex">
      {/* Sovereign Sidebar */}
      <SovereignSidebar />

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden pb-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="h-full w-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Pulse Feed */}
      <PulseFeed />
      
      {/* Keyboard Shortcuts Modal */}
      <KeyboardShortcutsModal />

      {/* Background Grid Effect */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
    </div>
  );
}