import { useState } from "react";
import { Terminal as TerminalIcon, X, LineChart, AlertTriangle, Cpu } from "lucide-react";

export function IdePanel() {
    const [activeTab, setActiveTab] = useState("terminal");
    const [isOpen, setIsOpen] = useState(true);

    const [terminalLines, setTerminalLines] = useState([
        { text: "AETHER OS Terminal v5.0.1", type: "system" },
        { text: "Ready for protocol injection.", type: "system" },
    ]);
    const [terminalInput, setTerminalInput] = useState("");

    const handleTerminalSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!terminalInput) return;

        const newLines = [...terminalLines, { text: `admin@aether-mesh: $ ${terminalInput}`, type: "command" }];

        // Simple command responses
        if (terminalInput === "npm run build") {
            newLines.push({ text: "[BUILD] Initializing mesh compiler...", type: "system" });
            newLines.push({ text: "✔ Optimization complete. Output saved to /dist.", type: "success" });
        } else if (terminalInput === "clear") {
            setTerminalLines([]);
            setTerminalInput("");
            return;
        } else {
            newLines.push({ text: `Protocol "${terminalInput}" not recognized.`, type: "error" });
        }

        setTerminalLines(newLines);
        setTerminalInput("");
    };

    if (!isOpen) return null;

    const tabs = [
        { id: "problems", label: "Problems", icon: AlertTriangle },
        { id: "output", label: "Output", icon: Cpu },
        { id: "terminal", label: "Terminal", icon: TerminalIcon },
        { id: "debug", label: "Debug Console", icon: LineChart },
    ];

    return (
        <div className="h-64 bg-space-black border-t border-glass-border flex flex-col overflow-hidden">
            <div className="h-9 glass-surface border-b border-glass-border flex items-center px-4 justify-between select-none">
                <div className="flex gap-4 h-full">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                text-[10px] uppercase font-bold tracking-widest px-1 relative h-full flex items-center transition-colors
                ${activeTab === tab.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}
              `}
                        >
                            {tab.label}
                            {activeTab === tab.id && (
                                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-sovereign-purple" />
                            )}
                        </button>
                    ))}
                </div>
                <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 hover:bg-white/5 rounded text-muted-foreground hover:text-foreground"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            <div className="flex-1 bg-space-black/80 p-4 font-mono text-xs overflow-auto custom-scrollbar flex flex-col">
                {activeTab === "terminal" ? (
                    <div className="flex-1 space-y-1">
                        {terminalLines.map((line, i) => (
                            <p key={i} className={`
                                ${line.type === 'error' ? 'text-red-400' :
                                    line.type === 'success' ? 'text-sovereign-teal' :
                                        line.type === 'command' ? 'text-foreground' : 'text-muted-foreground opacity-60'}
                            `}>
                                {line.text}
                            </p>
                        ))}
                        <form onSubmit={handleTerminalSubmit} className="flex gap-2">
                            <span className="text-sovereign-purple shrink-0">admin@aether-mesh:</span>
                            <input
                                type="text"
                                value={terminalInput}
                                onChange={(e) => setTerminalInput(e.target.value)}
                                autoFocus
                                className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:opacity-20"
                                placeholder="Enter command..."
                            />
                        </form>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center opacity-10">
                        <Cpu className="w-12 h-12 mb-4" />
                        <p className="uppercase tracking-[0.3em]">Protocol Idle</p>
                    </div>
                )}
            </div>
        </div>
    );
}
