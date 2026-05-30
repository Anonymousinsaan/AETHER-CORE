import { useState, ReactNode } from "react";
import { Sidebar } from "./Sidebar.tsx";
import { Header } from "./Header.tsx";
import { CommandFeed } from "./CommandFeed.tsx";
import { PanelRightClose, PanelRightOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils.ts";

interface MainLayoutProps {
    children: (activeTab: string) => ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
    const [activeTab, setActiveTab] = useState("vision");
    const [isFeedVisible, setIsFeedVisible] = useState(true);

    return (
        <div className="flex h-screen w-full bg-[#020203] text-slate-400 overflow-hidden font-sans selection:bg-brand-purple/30 cosmic-bg">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
                <Header activeTab={activeTab} />
                <main className="flex-1 overflow-y-auto relative custom-scrollbar">
                    {children(activeTab)}

                    {/* Floating Toggle for Feed */}
                    <button
                        onClick={() => setIsFeedVisible(!isFeedVisible)}
                        className={cn(
                            "fixed bottom-8 right-8 z-50 p-4 rounded-2xl border transition-all shadow-2xl backdrop-blur-2xl",
                            isFeedVisible
                                ? "bg-white/5 border-white/10 text-slate-500 hover:text-white"
                                : "bg-brand-purple/20 border-brand-purple/30 text-brand-purple hover:scale-105 active:scale-95 shadow-brand-purple/20"
                        )}
                    >
                        {isFeedVisible ? <PanelRightClose className="w-5 h-5" /> : <PanelRightOpen className="w-5 h-5" />}
                    </button>
                </main>
            </div>

            <AnimatePresence mode="wait">
                {isFeedVisible && (
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 340, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        transition={{ type: "spring", damping: 25, stiffness: 120 }}
                        className="border-l border-white/5 overflow-hidden cosmic-glass"
                    >
                        <CommandFeed />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
