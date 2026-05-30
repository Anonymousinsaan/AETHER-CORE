import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Bot,
    Send,
    Sparkles,
    Zap,
    Terminal,
    Cpu,
    Shield,
    MessageSquare,
    RotateCcw,
    ChevronDown,
    BrainCircuit,
    Command
} from "lucide-react";
import { getSystemPrompt } from "../../lib/ai/SovereignIntelligence";
import { useVault } from "../../lib/VaultContext";

const AGENTS = [
    { id: "Architect", name: "Aether Architect", icon: Bot, color: "text-sovereign-teal", bg: "bg-sovereign-teal/10" },
    { id: "RefactorGhost", name: "Refactor Ghost", icon: Cpu, color: "text-purple-400", bg: "bg-purple-400/10" },
    { id: "SovereignShield", name: "Sovereign Shield", icon: Shield, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { id: "DocGenie", name: "Doc Genie", icon: Sparkles, color: "text-amber-400", bg: "bg-amber-400/10" },
];

interface Action {
    label: string;
    type: "sql" | "deploy" | "task" | "page";
    payload: any;
}

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    agent?: string;
    timestamp: Date;
    actions?: Action[];
}

export function AetherAssistant() {
    const { keys } = useVault();
    const geminiKey = keys.geminiKey;
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "assistant",
            content: "Sovereign Intelligence initialized. I am the Aether Architect. How shall we expand the grid today?",
            agent: "Architect",
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [selectedAgent, setSelectedAgent] = useState(AGENTS[0]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim() || isTyping) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // MOCK AI LOGIC (Since we need a real API call integration)
        // In a real scenario, we'd use getSystemPrompt(selectedAgent.id) and Gemini API
        setTimeout(() => {
            const { content, actions } = generateSovereignResponse(input, selectedAgent.id);
            const assistantMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content,
                agent: selectedAgent.id,
                actions,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, assistantMsg]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="h-full flex flex-col bg-space-black/20 overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(45,212,191,0.05),transparent)] pointer-events-none" />

            {/* Header */}
            <div className="p-6 border-b border-glass-border bg-space-black/40 backdrop-blur-xl flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-sovereign-teal/10 rounded-2xl border border-sovereign-teal/20 shadow-lg shadow-sovereign-teal/5">
                        <BrainCircuit className="w-6 h-6 text-sovereign-teal" />
                    </div>
                    <div>
                        <h2 className="font-mono uppercase tracking-[0.2em] text-sm font-black text-white">Sovereign Intelligence</h2>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Global Brain · Multi-Agent Mesh</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-glass-border rounded-xl">
                        <div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse" />
                        <span className="text-[10px] font-black text-sovereign-teal uppercase tracking-widest">Active Link</span>
                    </div>
                    <button className="p-3 glass-surface border border-glass-border rounded-xl hover:border-sovereign-teal/30 text-slate-500 transition-all">
                        <RotateCcw className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Chat Area */}
            <div ref={scrollRef} className="flex-1 overflow-auto p-8 space-y-8 custom-scrollbar relative z-10">
                <AnimatePresence mode="popLayout">
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                            <div className={`max-w-[80%] flex items-start gap-4 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                                <div className={`w-10 h-10 rounded-2xl border border-glass-border flex items-center justify-center flex-shrink-0 mt-1 ${msg.role === "user" ? "bg-white/5 text-slate-400" :
                                    AGENTS.find(a => a.id === msg.agent)?.bg || "bg-sovereign-teal/10"
                                    }`}>
                                    {msg.role === "user" ? <Command className="w-5 h-5" /> :
                                        msg.agent === "RefactorGhost" ? <Cpu className="w-5 h-5 text-purple-400" /> :
                                            msg.agent === "SovereignShield" ? <Shield className="w-5 h-5 text-emerald-400" /> :
                                                <Bot className="w-5 h-5 text-sovereign-teal" />}
                                </div>
                                <div className={`space-y-2 ${msg.role === "user" ? "items-end" : "items-start"}`}>
                                    <div className={`p-6 rounded-3xl border ${msg.role === "user" ? "bg-white/5 border-glass-border" : "glass-surface border-sovereign-teal/20"
                                        }`}>
                                        <p className="text-xs leading-relaxed text-foreground font-mono tracking-tight whitespace-pre-wrap">
                                            {msg.content}
                                        </p>
                                        
                                        {msg.actions && msg.actions.length > 0 && (
                                            <div className="mt-6 flex flex-wrap gap-3">
                                                {msg.actions.map((action, idx) => (
                                                    <motion.button
                                                        key={idx}
                                                        whileHover={{ scale: 1.05, y: -2 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        className="px-4 py-2 bg-sovereign-teal/10 border border-sovereign-teal/30 rounded-xl text-[10px] font-black uppercase tracking-widest text-sovereign-teal flex items-center gap-2 hover:bg-sovereign-teal/20 transition-all shadow-lg shadow-sovereign-teal/5"
                                                        onClick={() => {
                                                            alert(`SOVEREIGN COMMAND EXECUTION: ${action.label}\nStatus: Establishing Mesh Link...`);
                                                        }}
                                                    >
                                                        <Zap className="w-3 h-3" />
                                                        {action.label}
                                                    </motion.button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest px-2">
                                        {msg.agent || "Administrator"} · {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex justify-start"
                        >
                            <div className="flex items-center gap-4 bg-white/5 border border-glass-border rounded-2xl px-6 py-4">
                                <div className="flex gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-sovereign-teal animate-bounce" />
                                    <span className="w-1.5 h-1.5 rounded-full bg-sovereign-teal animate-bounce [animation-delay:0.2s]" />
                                    <span className="w-1.5 h-1.5 rounded-full bg-sovereign-teal animate-bounce [animation-delay:0.4s]" />
                                </div>
                                <span className="text-[9px] font-black text-sovereign-teal uppercase tracking-[0.2em] font-mono italic">Synchronizing Mesh...</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="p-8 border-t border-glass-border bg-black/40 backdrop-blur-xl relative z-10">
                <div className="max-w-4xl mx-auto flex items-end gap-6">
                    {/* Agent Selection */}
                    <div className="hidden md:flex flex-col gap-2">
                        <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest ml-1">Directive</span>
                        <div className="flex bg-white/5 p-1 rounded-2xl border border-glass-border">
                            {AGENTS.map((agent) => (
                                <button
                                    key={agent.id}
                                    onClick={() => setSelectedAgent(agent)}
                                    className={`p-2.5 rounded-xl transition-all ${selectedAgent.id === agent.id ? "bg-white/10 text-white shadow-lg" : "text-slate-600 hover:text-slate-400"
                                        }`}
                                    title={agent.name}
                                >
                                    <agent.icon className="w-4 h-4" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 relative">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                            placeholder={`Broadcast instruction to ${selectedAgent.name}...`}
                            className="w-full bg-[#050506] border border-glass-border rounded-2xl px-6 py-4 text-sm font-mono text-white placeholder:text-slate-700 outline-none focus:border-sovereign-teal/30 focus:shadow-[0_0_30px_rgba(45,212,191,0.05)] transition-all resize-none h-[54px] max-h-32"
                        />
                        <div className="absolute right-4 bottom-4 flex items-center gap-3">
                            <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest hidden sm:block">Shift + Enter</span>
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || isTyping}
                                className={`p-2.5 rounded-xl transition-all ${input.trim() ? "sovereign-gradient text-white shadow-lg shadow-sovereign-teal/20" : "bg-white/5 text-slate-800"
                                    }`}
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Terminal Log Drawer (Mock) */}
            <div className="h-10 bg-black/60 border-t border-glass-border flex items-center justify-between px-8 text-[9px] font-mono text-slate-600 uppercase tracking-widest">
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2">
                        <Terminal className="w-3 h-3 text-purple-400" />
                        [ INF ] ARCHITECT_V4_CORE :: OK
                    </span>
                    <span className="flex items-center gap-2">
                        <Cpu className="w-3 h-3 text-sovereign-teal" />
                        [ LOAD ] 12% :: COGNITIVE_MESH
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-amber-500" /> GEMINI PRO 1.5 ACTIVE</span>
                </div>
            </div>
        </div>
    );
}

function generateSovereignResponse(input: string, agent: string): { content: string, actions?: Action[] } {
    const i = input.toLowerCase();

    if (agent === "RefactorGhost") {
        if (i.includes("database") || i.includes("sql") || i.includes("optimize")) {
            return {
                content: "Ghost protocol engaged. Analyzed SQL queries in Sovereign Studio. Suggested optimization: Add index to 'profiles' table on 'id' and 'created_at'. Entropy reduced by 14%.",
                actions: [{ label: "Execute Optimization SQL", type: "sql", payload: "CREATE INDEX idx_profiles_id_created_at ON profiles(id, created_at);" }]
            };
        }
        return { content: "Ghost scan complete. No critical entropy detected in current mesh. Standing by for refactor directive." };
    }

    if (agent === "SovereignShield") {
        if (i.includes("user") || i.includes("auth") || i.includes("security")) {
            return {
                content: "Shield active. Audited RLS policies for active users. Recommendation: Enable strict MFA for administrative nodes. Security posture: Robust.",
                actions: [{ label: "Enforce MFA Protocol", type: "task", payload: "MFA_STRICT_ENABLE" }]
            };
        }
        return { content: "Shield online. Monitoring encryption layers. All sovereign links are secured." };
    }

    if (agent === "DocGenie") {
        if (i.includes("docs") || i.includes("page") || i.includes("summary")) {
            return {
                content: "Scribe active. Compiled architectural summary for current cycle. Ready to inject into Knowledge Pages.",
                actions: [{ label: "Generate Tech Spec Page", type: "page", payload: "SPEC_GEN_MESH_V1" }]
            };
        }
        return { content: "Doc Genie stands ready to summarize your sovereign progress." };
    }

    // Default Architect Logic
    if (i.includes("ship") || i.includes("deploy")) {
        return {
            content: "Fleet command received. Analyzed ship status in Fleet Dashboard. We have 12 active nodes. Ready to launch the 'Mesh Sync Hub' to eu-west-node-2.",
            actions: [{ label: "Confirm Deployment to Node-2", type: "deploy", payload: { node: "node-2", app: "mesh-sync-hub" } }]
        };
    }
    
    if (i.includes("cycle") || i.includes("manager") || i.includes("task")) {
        return {
            content: "Manager protocol synchronized. Current cycle 'Alpha Mesh Integration' is at 65% completion. We need to triage 3 critical blockers in the 'Inference Engine' module.",
            actions: [{ label: "Triage Inference Blockers", type: "task", payload: "TRIAGE_BLOCKERS" }]
        };
    }

    if (i.includes("data") || i.includes("studio")) {
        return {
            content: "Studio link established. Real-time data sync is active for all sovereign tables. The profiles table is currently receiving 14 op/s.",
            actions: [{ label: "Inspect Studio Realtime", type: "sql", payload: "SELECT * FROM realtime_stats;" }]
        };
    }

    return { content: "Aether Architect stands ready. My sovereign knowledge base encompasses the entire Aether Core ecosystem. How shall we expand the grid, Commander?" };
}
