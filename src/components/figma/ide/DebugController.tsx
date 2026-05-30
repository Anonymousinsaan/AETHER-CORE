import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bug, Play, Square, Pause, RotateCcw, StepForward, ArrowDownLeft, ArrowUpRight, Plus, Trash2, Code2 } from 'lucide-react';

interface Variable {
    name: string;
    value: string;
    type: string;
}

interface CallStackFrame {
    id: string;
    name: string;
    file: string;
    line: number;
}

export function DebugController() {
    const [isRunning, setIsRunning] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [activeTab, setActiveTab] = useState<'variables' | 'watch' | 'callstack'>('variables');

    const mockVariables: Variable[] = [
        { name: 'user_count', value: '42', type: 'number' },
        { name: 'is_active', value: 'true', type: 'boolean' },
        { name: 'session_token', value: '"eyJhbGciOiJIUzI1..."', type: 'string' },
        { name: 'config', value: 'Object', type: 'object' },
    ];

    const mockCallStack: CallStackFrame[] = [
        { id: '1', name: 'processRequest', file: 'auth.ts', line: 142 },
        { id: '2', name: 'validateToken', file: 'middleware.ts', line: 56 },
        { id: '3', name: '<anonymous>', file: 'server.ts', line: 12 },
    ];

    const toggleDebug = () => {
        if (isRunning) {
            setIsRunning(false);
            setIsPaused(false);
        } else {
            setIsRunning(true);
            setIsPaused(false);
            // Simulate hitting a breakpoint
            setTimeout(() => setIsPaused(true), 1500);
        }
    };

    return (
        <div className="flex flex-col h-full bg-space-black border-l border-glass-border w-80 text-sm">
            {/* Header & Controls */}
            <div className="p-4 border-b border-glass-border bg-black/20">
                <div className="flex items-center gap-2 mb-4">
                    <Bug className="w-4 h-4 text-sovereign-purple" />
                    <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-foreground/80">Debug Controller</h3>
                </div>

                <div className="flex items-center justify-center gap-1 bg-space-black/50 p-1.5 border border-glass-border rounded-lg shadow-inner">
                    {!isRunning ? (
                        <button onClick={toggleDebug} className="p-1.5 text-green-400 hover:bg-white/5 rounded transition-colors" title="Start Debugging">
                            <Play className="w-4 h-4 fill-current" />
                        </button>
                    ) : (
                        <>
                            {isPaused ? (
                                <button onClick={() => setIsPaused(false)} className="p-1.5 text-green-400 hover:bg-white/5 rounded transition-colors" title="Continue">
                                    <Play className="w-4 h-4 fill-current" />
                                </button>
                            ) : (
                                <button onClick={() => setIsPaused(true)} className="p-1.5 text-blue-400 hover:bg-white/5 rounded transition-colors" title="Pause">
                                    <Pause className="w-4 h-4 fill-current" />
                                </button>
                            )}

                            <div className="w-px h-4 bg-glass-border mx-1" />

                            <button className="p-1.5 text-sovereign-teal hover:bg-white/5 rounded transition-colors" title="Step Over">
                                <StepForward className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 text-sovereign-teal hover:bg-white/5 rounded transition-colors" title="Step Into">
                                <ArrowDownLeft className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 text-sovereign-teal hover:bg-white/5 rounded transition-colors" title="Step Out">
                                <ArrowUpRight className="w-4 h-4" />
                            </button>

                            <div className="w-px h-4 bg-glass-border mx-1" />

                            <button className="p-1.5 text-yellow-400 hover:bg-white/5 rounded transition-colors" title="Restart">
                                <RotateCcw className="w-4 h-4" />
                            </button>
                            <button onClick={toggleDebug} className="p-1.5 text-red-400 hover:bg-white/5 rounded transition-colors" title="Stop">
                                <Square className="w-4 h-4 fill-current" />
                            </button>
                        </>
                    )}
                </div>

                {/* Status Indicator */}
                <div className="mt-3 flex items-center justify-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${isRunning ? (isPaused ? 'bg-yellow-500 animate-pulse' : 'bg-green-500 animate-pulse') : 'bg-muted-foreground'}`} />
                    <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                        {isRunning ? (isPaused ? 'Paused on Breakpoint' : 'Running') : 'Inactive'}
                    </span>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-glass-border bg-black/10">
                {(['variables', 'watch', 'callstack'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-2 text-[10px] font-mono uppercase tracking-wider border-b-2 transition-colors ${activeTab === tab
                            ? 'border-sovereign-purple text-foreground'
                            : 'border-transparent text-muted-foreground hover:text-foreground/80'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className="flex flex-col gap-1"
                    >
                        {activeTab === 'variables' && (
                            <div className="space-y-1 py-2">
                                {mockVariables.map(v => (
                                    <div key={v.name} className="flex flex-col px-2 py-1.5 rounded hover:bg-white/5 group border border-transparent hover:border-glass-border transition-colors">
                                        <span className="font-mono text-[11px] text-blue-400">{v.name}</span>
                                        <div className="flex items-center justify-between mt-0.5">
                                            <span className={`font-mono text-[11px] truncate ${v.type === 'string' ? 'text-green-400' : v.type === 'number' ? 'text-purple-400' : 'text-foreground'}`}>{v.value}</span>
                                            <span className="font-mono text-[9px] text-muted-foreground opacity-0 group-hover:opacity-100">{v.type}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'watch' && (
                            <div className="p-2 space-y-4">
                                <div className="flex items-center gap-2 text-muted-foreground text-[11px] font-mono border border-dashed border-glass-border p-2 rounded hover:bg-white/5 cursor-pointer">
                                    <Plus className="w-3 h-3" />
                                    <span>Add watch expression</span>
                                </div>
                            </div>
                        )}

                        {activeTab === 'callstack' && (
                            <div className="space-y-1 py-2">
                                {mockCallStack.map((frame, i) => (
                                    <div key={frame.id} className={`flex flex-col px-2 py-1.5 rounded hover:bg-white/5 cursor-pointer border border-transparent hover:border-glass-border transition-colors ${i === 0 && isPaused ? 'bg-sovereign-purple/10 border-sovereign-purple/30' : ''}`}>
                                        <span className="font-mono text-[11px] text-yellow-200">{frame.name}</span>
                                        <div className="flex items-center gap-2 mt-0.5 font-mono text-[10px] text-muted-foreground">
                                            <Code2 className="w-3 h-3" />
                                            <span>{frame.file}:{frame.line}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
