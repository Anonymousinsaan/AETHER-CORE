import { useState, useEffect, useRef } from "react";
import { Send, Terminal, Reply, Circle } from "lucide-react";
import { cn } from "../../lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { LogEntry, sendInstruction, onAgentLog } from "../../lib/agents";

const INITIAL_LOGS: LogEntry[] = [
    { id: "1", agent: "RefactorGhost", message: "Scanning codebase for circular dependencies...", timestamp: "12:45", type: "log", status: "working", channel: "ghost-workers" },
    { id: "2", agent: "DocGenie", message: "Generated 12 JSDoc comments for DataStudio.tsx", timestamp: "12:48", type: "success", status: "idle", channel: "ghost-workers" },
    { id: "3", agent: "TaskMaster", message: "Analyzing task complexity and suggesting breakdowns", timestamp: "12:50", type: "log", status: "working", channel: "ghost-workers" },
    { id: "4", agent: "System", message: "AETHER MESH: Node synchronization stable at 94%.", timestamp: "12:55", type: "log", status: "idle", channel: "system" },
];

const CHANNELS = ["system", "ghost-workers", "instructions"];

export function CommandFeed() {
    const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
    const [input, setInput] = useState("");
    const [replyingTo, setReplyingTo] = useState<string | null>(null);
    const [activeChannel, setActiveChannel] = useState("ghost-workers");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    // Connect to real agent bridge & Simulate log stream
    useEffect(() => {
        let unlisten: any;
        const setup = async () => {
            unlisten = await onAgentLog((newLog: LogEntry) => {
                setLogs((prev: LogEntry[]) => [...prev, { ...newLog, channel: "ghost-workers" }]);
            });
        };
        setup();

        // Simulation for "Pulse"
        const interval = setInterval(() => {
            if (Math.random() > 0.7) {
                const agents = ["RefactorGhost", "DocGenie", "TaskMaster"];
                const agent = agents[Math.floor(Math.random() * agents.length)];
                const messages = [
                    "Checking buffer integrity...",
                    "Optimizing mesh traversal...",
                    "Awaiting instructions...",
                    "Scanning for vulnerabilities...",
                    "Syncing local vault..."
                ];
                const msg = messages[Math.floor(Math.random() * messages.length)];

                setLogs(prev => [...prev.slice(-49), {
                    id: Date.now().toString(),
                    agent,
                    message: msg,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    type: "log",
                    status: "working",
                    channel: "ghost-workers"
                }]);
            }
        }, 5000);

        return () => {
            if (unlisten) unlisten();
            clearInterval(interval);
        };
    }, []);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const msg = input;
        setInput(""); // Promptly clear input

        const newEntry: LogEntry = {
            id: Date.now().toString(),
            agent: "Administrator",
            message: msg,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: "instruction",
            replyTo: replyingTo || undefined,
            channel: "instructions",
        };

        setLogs((prev: LogEntry[]) => [...prev, newEntry]);
        setReplyingTo(null);
        setActiveChannel("instructions");

        // Send real instruction
        await sendInstruction(msg);
    };

    const getAgentColor = (agent: string) => {
        const colors: Record<string, string> = {
            RefactorGhost: "purple",
            DocGenie: "blue",
            TaskMaster: "emerald",
            Administrator: "slate",
        };
        return colors[agent] || "purple";
    };

    const getStatusColor = (status?: string) => {
        switch (status) {
            case "working": return "text-purple-400 animate-pulse";
            case "idle": return "text-slate-600";
            case "error": return "text-red-400";
            default: return "text-slate-600";
        }
    };

    return (
        <div className="w-80 h-full border-l border-white/5 bg-[#050506]/90 backdrop-blur-3xl flex flex-col overflow-hidden shadow-2xl">
            {/* Command Header & Channel Selector */}
            <header className="border-b border-white/5 bg-[#0a0a0b] flex flex-col p-1">
                <div className="h-10 border-b border-white/5 flex items-center justify-between px-4">
                    <div className="flex items-center gap-2.5">
                        <Terminal className="w-3.5 h-3.5 text-purple-400" />
                        <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Pulse</span>
                    </div>
                </div>
                <div className="flex items-center gap-1 p-1">
                    {CHANNELS.map(ch => (
                        <button
                            key={ch}
                            onClick={() => setActiveChannel(ch)}
                            className={cn(
                                "flex-1 px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest transition-all",
                                activeChannel === ch
                                    ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                                    : "text-slate-600 hover:text-slate-400"
                            )}
                        >
                            #{ch}
                        </button>
                    ))}
                </div>
            </header>

            {/* Terminal Feed Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.03),transparent)]">
                <AnimatePresence initial={false}>
                    {logs.filter(l => (l as any).channel === activeChannel).map((log: LogEntry) => {
                        const replyToLog = log.replyTo ? logs.find(l => l.id === log.replyTo) : null;
                        const agentColor = getAgentColor(log.agent);

                        return (
                            <motion.div
                                key={log.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-[#0a0a0b] border border-white/[0.03] rounded-lg p-3 space-y-2 group hover:border-purple-400/20 transition-all"
                            >
                                {/* Reply indicator */}
                                {replyToLog && (
                                    <div className="flex items-center gap-2 text-[8px] text-slate-600 mb-1">
                                        <Reply className="w-3 h-3" />
                                        <span>Replying to {replyToLog.agent}</span>
                                    </div>
                                )}

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        {/* Agent avatar */}
                                        <div className={cn(
                                            "w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-black border",
                                            log.agent === "Administrator"
                                                ? "bg-slate-800/50 border-slate-700 text-slate-500"
                                                : `bg-${agentColor}-500/10 border-${agentColor}-400/30 text-${agentColor}-400`
                                        )}>
                                            {log.agent.substring(0, 2).toUpperCase()}
                                        </div>

                                        <div className="flex flex-col">
                                            <span className={cn(
                                                "text-[9px] font-black uppercase tracking-widest",
                                                log.agent === "Administrator" ? "text-slate-500" : "text-purple-400"
                                            )}>
                                                {log.agent}
                                            </span>
                                            {log.status && (
                                                <div className="flex items-center gap-1">
                                                    <Circle className={cn("w-1 h-1 rounded-full fill-current", getStatusColor(log.status))} />
                                                    <span className={cn("text-[7px] font-bold uppercase tracking-wider", getStatusColor(log.status))}>
                                                        {log.status}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <span className="text-[8px] text-slate-700 font-mono font-bold tracking-tighter">{log.timestamp}</span>
                                </div>

                                <div className={cn(
                                    "text-[10px] leading-relaxed font-medium tracking-tight",
                                    log.type === "instruction" ? "text-slate-300 italic" : "text-slate-400"
                                )}>
                                    {log.message}
                                </div>

                                {log.type === "success" && (
                                    <div className="flex items-center gap-1.5 mt-2">
                                        <div className="h-0.5 flex-1 bg-emerald-500/10 overflow-hidden">
                                            <div className="h-full w-full bg-emerald-500/30" />
                                        </div>
                                        <span className="text-[7px] font-black text-emerald-500 uppercase tracking-[0.2em]">Validated</span>
                                    </div>
                                )}

                                {/* Reply button */}
                                {log.agent !== "Administrator" && (
                                    <button
                                        onClick={() => setReplyingTo(log.id)}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity text-[8px] font-bold text-purple-400 hover:text-purple-300 uppercase tracking-wider flex items-center gap-1"
                                    >
                                        <Reply className="w-3 h-3" />
                                        Reply
                                    </button>
                                )}
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Command Entry Buffer */}
            <div className="p-4 bg-[#0a0a0b] border-t border-white/5 shadow-[0_-10px_30px_rgba(0,0,0,0.4)]">
                {replyingTo && (
                    <div className="mb-2 flex items-center justify-between px-3 py-2 bg-purple-500/10 border border-purple-400/20 rounded-lg">
                        <div className="flex items-center gap-2 text-[8px] text-purple-300">
                            <Reply className="w-3 h-3" />
                            <span>Replying to {logs.find(l => l.id === replyingTo)?.agent}</span>
                        </div>
                        <button
                            onClick={() => setReplyingTo(null)}
                            className="text-[8px] text-slate-500 hover:text-purple-400 font-bold"
                        >
                            Cancel
                        </button>
                    </div>
                )}
                <form onSubmit={handleSend} className="relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                        <span className="text-purple-400 text-[8px] font-black animate-pulse">{">"}</span>
                        <div className="w-px h-3 bg-white/5" />
                    </div>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={replyingTo ? "REPLY TO AGENT..." : "INPUT INSTRUCTION..."}
                        className="w-full bg-[#050506] border border-purple-400/20 rounded pl-10 pr-10 py-2.5 text-[10px] font-bold text-white uppercase tracking-widest focus:outline-none focus:border-purple-400/50 focus:shadow-[0_0_15px_rgba(139,92,246,0.2)] transition-all placeholder:text-slate-800"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded text-slate-700 hover:text-purple-400 transition-colors disabled:opacity-20"
                    >
                        <Send className="w-3.5 h-3.5" />
                    </button>
                </form>
                <div className="flex items-center justify-between mt-3 px-1 text-[7px] font-black text-slate-700 uppercase tracking-widest">
                    <span>Protocol: Sovereign-V4</span>
                    <span>Buffer: Active</span>
                </div>
            </div>
        </div>
    );
}
