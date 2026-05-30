import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    GitPullRequest,
    Search,
    Filter,
    ChevronRight,
    GitBranch,
    MessageSquare,
    CheckCircle2,
    Clock,
    X,
    User,
    Check,
    GitMerge,
    ArrowRight,
    Code,
    Activity,
    AlertCircle
} from "lucide-react";

interface MergeRequest {
    id: string;
    title: string;
    source: string;
    target: string;
    author: string;
    status: 'open' | 'merged' | 'closed' | 'draft';
    pipeline: 'success' | 'failed' | 'running' | 'pending';
    approvals: number;
    requiredApprovals: number;
    updated: string;
    description: string;
}

const initialMRs: MergeRequest[] = [
    {
        id: "MR-42",
        title: "Integrate TanStack Table in Studio",
        source: "feature/tanstack-tables",
        target: "main",
        author: "Alpha",
        status: "open",
        pipeline: "success",
        approvals: 2,
        requiredApprovals: 2,
        updated: "15m ago",
        description: "Upgrading the core data grid logic to use TanStack Table for better performance and native filtering capabilities."
    },
    {
        id: "MR-41",
        title: "Sovereign Vault Handshake Protocol",
        source: "security/vault-sync",
        target: "main",
        author: "Omega",
        status: "open",
        pipeline: "running",
        approvals: 1,
        requiredApprovals: 2,
        updated: "2h ago",
        description: "Implementing a more robust handshake during the initial vault unlocking phase to prevent mesh-grid timeouts."
    },
    {
        id: "MR-40",
        title: "Refactor Edge Function Logs",
        source: "fix/edge-logs",
        target: "main",
        author: "Vesper",
        status: "merged",
        pipeline: "success",
        approvals: 2,
        requiredApprovals: 2,
        updated: "Yesterday",
        description: "Ensuring all Deno engine logs are correctly piped to the native AETHER CORE terminal."
    },
    {
        id: "MR-39",
        title: "Add Mesh Topology View",
        source: "feature/mesh-topo",
        target: "main",
        author: "Alpha",
        status: "draft",
        pipeline: "failed",
        approvals: 0,
        requiredApprovals: 2,
        updated: "3 days ago",
        description: "Drafting the base SVG components for visualizing the dynamic mesh network topology."
    }
];

export function MergeRequests() {
    const [mrs, setMrs] = useState<MergeRequest[]>(initialMRs);
    const [selectedMR, setSelectedMR] = useState<MergeRequest | null>(null);
    const [commentText, setCommentText] = useState("");
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newMR, setNewMR] = useState<Partial<MergeRequest>>({
        title: "",
        description: "",
        source: "feature/new-mesh",
        target: "main",
        author: "Alpha"
    });

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden relative">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-space-black/40 backdrop-blur-xl">
                <div className="flex items-center gap-6">
                    <div>
                        <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                            <GitPullRequest className="w-5 h-5 text-sovereign-purple" />
                            Merge Protocols
                        </h2>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Code Review · Mesh Consolidation</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Locate MR segment..."
                            className="bg-space-black border border-glass-border rounded-xl pl-10 pr-4 py-2 text-xs focus:border-sovereign-purple/50 outline-none transition-all w-64 shadow-inner"
                        />
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsCreateModalOpen(true)}
                        className="flex items-center gap-3 sovereign-gradient text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg shadow-sovereign-purple/20"
                    >
                        <GitBranch className="w-4 h-4" />
                        New Request
                    </motion.button>
                </div>
            </div>

            {/* MR List */}
            <div className="flex-1 overflow-auto p-8 custom-scrollbar">
                <div className="glass-surface rounded-3xl overflow-hidden border border-glass-border shadow-2xl bg-black/10 backdrop-blur-md">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-space-black/60 border-b border-glass-border">
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Request Identity</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Transit Path</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono text-center">Mesh Status</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono text-right">Approvals</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mrs.map((mr, i) => (
                                <motion.tr
                                    key={mr.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => setSelectedMR(mr)}
                                    className="border-b border-glass-border/30 hover:bg-sovereign-purple/5 transition-all group cursor-pointer"
                                >
                                    <td className="px-8 py-6 flex items-center gap-5">
                                        <div className="p-3 bg-space-black rounded-xl border border-glass-border group-hover:border-sovereign-purple/30 transition-colors">
                                            <GitPullRequest className={`w-4 h-4 ${mr.status === 'merged' ? 'text-sovereign-teal' : 'text-sovereign-purple'}`} />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-black uppercase tracking-tight text-foreground group-hover:text-sovereign-purple transition-colors">{mr.title}</span>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-[9px] text-sovereign-purple font-mono font-black">{mr.id}</span>
                                                <span className="text-[9px] text-muted-foreground font-mono uppercase">BY {mr.author} · {mr.updated}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3 text-muted-foreground font-mono text-[10px]">
                                            <span className="px-2 py-0.5 bg-black/40 rounded border border-glass-border text-foreground">{mr.source}</span>
                                            <ArrowRight className="w-3 h-3 opacity-30" />
                                            <span className="px-2 py-0.5 bg-black/40 rounded border border-glass-border">{mr.target}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex justify-center flex-col items-center gap-1.5">
                                            <PipelineBadge status={mr.pipeline} />
                                            <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">{mr.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <div className="flex -space-x-2">
                                                {[...Array(mr.approvals)].map((_, i) => (
                                                    <div key={i} className="w-6 h-6 rounded-full border-2 border-space-black bg-sovereign-teal/20 flex items-center justify-center">
                                                        <Check className="w-3 h-3 text-sovereign-teal" />
                                                    </div>
                                                ))}
                                                {[...Array(mr.requiredApprovals - mr.approvals)].map((_, i) => (
                                                    <div key={i} className="w-6 h-6 rounded-full border-2 border-dashed border-glass-border bg-black/20" />
                                                ))}
                                            </div>
                                            <span className="ml-2 text-[10px] font-mono font-black text-muted-foreground">{mr.approvals}/{mr.requiredApprovals}</span>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MR Detail & Diff Modal */}
            <AnimatePresence>
                {selectedMR && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center p-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedMR(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 30 }}
                            className="relative w-full max-w-6xl h-full glass-surface rounded-[2.5rem] border border-glass-border shadow-2xl bg-space-black/60 flex flex-col overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 sovereign-gradient opacity-60" />

                            {/* Modal Header */}
                            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-black/40">
                                <div className="flex items-center gap-6">
                                    <div className="w-10 h-10 rounded-xl bg-sovereign-purple/10 flex items-center justify-center border border-sovereign-purple/20">
                                        <GitPullRequest className="w-5 h-5 text-sovereign-purple" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-mono font-black text-sovereign-purple">{selectedMR.id}</span>
                                            <h3 className="text-sm font-black font-mono uppercase tracking-[0.2em]">{selectedMR.title}</h3>
                                        </div>
                                        <div className="flex items-center gap-3 mt-1">
                                            <PipelineBadge status={selectedMR.pipeline} />
                                            <div className="h-3 w-px bg-glass-border mx-1" />
                                            <span className="text-[9px] text-muted-foreground uppercase font-mono tracking-widest">SUBMITTED BY {selectedMR.author} · {selectedMR.updated}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => {
                                            setMrs(mrs.map(m => m.id === selectedMR.id ? { ...m, status: 'merged' } : m));
                                            setSelectedMR({ ...selectedMR, status: 'merged' });
                                        }}
                                        className="px-6 py-2.5 sovereign-gradient text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-sovereign-purple/20 flex items-center gap-2"
                                    >
                                        <GitMerge className="w-4 h-4" /> Merge Protocol
                                    </motion.button>
                                    <button onClick={() => setSelectedMR(null)} className="p-2 text-muted-foreground hover:text-foreground">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Main Detail / Review Area */}
                            <div className="flex-1 flex overflow-hidden">
                                {/* Side Panel Info */}
                                <div className="w-80 border-r border-glass-border bg-black/20 p-8 space-y-8 overflow-auto custom-scrollbar">
                                    <div className="space-y-4">
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Oversight Summary</h4>
                                        <p className="text-xs font-mono text-foreground opacity-80 leading-relaxed border-l-2 border-sovereign-purple/30 pl-4">{selectedMR.description}</p>
                                    </div>

                                    <div className="space-y-6">
                                        <DetailItem label="Source Branch" value={selectedMR.source} icon={GitBranch} />
                                        <DetailItem label="Target Branch" value={selectedMR.target} icon={ArrowRight} />
                                        <DetailItem label="Identity Authority" value={selectedMR.author} icon={User} />
                                        <div className="p-4 bg-sovereign-teal/5 rounded-2xl border border-sovereign-teal/30">
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-sovereign-teal">Approvals</span>
                                                <span className="text-[10px] font-mono font-black text-sovereign-teal">{selectedMR.approvals}/{selectedMR.requiredApprovals}</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-sovereign-teal/20 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${(selectedMR.approvals / selectedMR.requiredApprovals) * 100}%` }}
                                                    className="h-full bg-sovereign-teal shadow-[0_0_8px_rgba(45,212,191,0.5)]"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-4 border-t border-glass-border/30">
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                                            <Activity className="w-3.5 h-3.5" /> Pipeline Status
                                        </h4>
                                        <div className="p-4 bg-black/40 rounded-2xl border border-glass-border/30 flex items-center gap-4">
                                            <Activity className={`w-4 h-4 ${selectedMR.pipeline === 'success' ? 'text-sovereign-teal animate-pulse' : 'text-sovereign-purple'}`} />
                                            <div>
                                                <div className="text-[10px] font-black text-foreground uppercase tracking-widest">Mesh Build {selectedMR.id}</div>
                                                <div className="text-[8px] text-muted-foreground font-mono mt-0.5 uppercase tracking-widest">{selectedMR.pipeline === 'success' ? 'All nodes synced' : 'In transit...'}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Main Review Area (Mock Diff) */}
                                <div className="flex-1 flex flex-col bg-space-black/40">
                                    <div className="h-12 border-b border-glass-border px-8 flex items-center justify-between bg-black/20">
                                        <div className="flex items-center gap-3">
                                            <Code className="w-4 h-4 text-sovereign-teal" />
                                            <span className="text-[10px] font-mono font-black uppercase tracking-widest">src/lib/meshProtocol.ts</span>
                                            <span className="px-2 py-0.5 bg-sovereign-teal/10 text-sovereign-teal rounded text-[8px] font-black uppercase">+124 -42</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button className="px-3 py-1 bg-white/5 border border-glass-border rounded-lg text-[9px] font-black uppercase tracking-widest hover:text-sovereign-purple transition-colors">Compare</button>
                                        </div>
                                    </div>

                                    <div className="flex-1 overflow-auto p-0 font-mono text-[11px] font-medium custom-scrollbar bg-[#0d1117]">
                                        <div className="grid grid-cols-[3rem_3rem_1fr] border-b border-white/5 bg-white/5 py-1 px-4 text-muted-foreground/40 font-black">
                                            <div>L</div><div>R</div><div>Protocol Handshake Interface</div>
                                        </div>
                                        <DiffLine oldL={10} newL={10} content="export interface MeshHandshake {" />
                                        <DiffLine oldL={11} newL={11} content="  nodeId: string;" />
                                        <DiffLine oldL={12} isDel content="-  timestamp: number;" />
                                        <DiffLine newL={12} isAdd content="+  protocolVersion: '5.2.0-Alpha';" />
                                        <DiffLine newL={13} isAdd content="+  secureToken: string;" />
                                        <DiffLine newL={14} isAdd content="+  meshSignature: Uint8Array;" />
                                        <DiffLine oldL={13} newL={15} content="  encryptionType: 'AES-GCM' | 'ChaCha20-Poly1305';" />
                                        <DiffLine oldL={14} newL={16} content="}" />
                                        <div className="h-4" />
                                        <div className="flex items-center justify-center p-8 opacity-20 flex-col gap-3">
                                            <AlertCircle className="w-8 h-8" />
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Next Segment: Node Discovery Logic</span>
                                        </div>
                                    </div>

                                    {/* Discussion Footer */}
                                    <div className="p-6 border-t border-glass-border bg-black/40">
                                        <div className="relative">
                                            <textarea
                                                value={commentText}
                                                onChange={(e) => setCommentText(e.target.value)}
                                                placeholder="Inject feedback into the discussion mesh..."
                                                className="w-full bg-space-black border border-glass-border rounded-2xl p-4 text-xs outline-none focus:border-sovereign-purple/50 min-h-[100px] resize-none font-mono"
                                            />
                                            <button
                                                onClick={() => {
                                                    if (!commentText.trim()) return;
                                                    setCommentText("");
                                                    // Simulation: just clear text for now as there's no persistent comment list per MR in state yet
                                                }}
                                                className="absolute bottom-4 right-4 px-4 py-2 sovereign-gradient rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-sovereign-purple/20"
                                            >
                                                Comment
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Create MR Modal */}
            <AnimatePresence>
                {isCreateModalOpen && (
                    <div className="absolute inset-0 z-[100] flex items-center justify-center p-8 bg-black/80 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="w-full max-w-lg glass-surface p-10 rounded-[3rem] border border-glass-border shadow-2xl relative bg-space-black/60"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-sm font-black font-mono uppercase tracking-[0.2em] flex items-center gap-3">
                                    <GitPullRequest className="w-5 h-5 text-sovereign-purple" />
                                    Launch Merge Request
                                </h3>
                                <button onClick={() => setIsCreateModalOpen(false)} className="p-2 text-muted-foreground hover:text-white"><X className="w-6 h-6" /></button>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Title Protocol</label>
                                    <input
                                        autoFocus
                                        type="text"
                                        value={newMR.title}
                                        onChange={(e) => setNewMR({ ...newMR, title: e.target.value })}
                                        placeholder="e.g. Optimize Mesh Sink"
                                        className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Source Branch</label>
                                        <input
                                            type="text"
                                            value={newMR.source}
                                            onChange={(e) => setNewMR({ ...newMR, source: e.target.value })}
                                            className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Target Branch</label>
                                        <input
                                            type="text"
                                            value={newMR.target}
                                            onChange={(e) => setNewMR({ ...newMR, target: e.target.value })}
                                            className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Summary Protocol</label>
                                    <textarea
                                        value={newMR.description}
                                        onChange={(e) => setNewMR({ ...newMR, description: e.target.value })}
                                        placeholder="Technical overview of changes..."
                                        className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono h-32 resize-none"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-4 mt-10">
                                <button
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="flex-1 py-4 border border-glass-border rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:bg-white/5 transition-colors"
                                >Abort</button>
                                <button
                                    onClick={() => {
                                        const id = `MR-${mrs.length + 42}`;
                                        setMrs([{ ...newMR as MergeRequest, id, status: 'open', pipeline: 'pending', approvals: 0, requiredApprovals: 2, updated: 'Just now' }, ...mrs]);
                                        setIsCreateModalOpen(false);
                                        setNewMR({ title: "", description: "", source: "feature/new", target: "main", author: "Alpha" });
                                    }}
                                    className="flex-1 py-4 sovereign-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-sovereign-purple/20 transition-all"
                                >Initialize</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function PipelineBadge({ status }: { status: MergeRequest['pipeline'] }) {
    if (status === 'success') return <div className="flex items-center gap-1.5 text-sovereign-teal"><CheckCircle2 className="w-3.5 h-3.5 shadow-[0_0_8px_rgba(45,212,191,0.5)]" /><span className="text-[9px] font-black font-mono uppercase tracking-widest">Success</span></div>;
    if (status === 'failed') return <div className="flex items-center gap-1.5 text-red-500"><X className="w-3.5 h-3.5" /><span className="text-[9px] font-black font-mono uppercase tracking-widest">Failed</span></div>;
    if (status === 'running') return <div className="flex items-center gap-1.5 text-sovereign-purple"><Activity className="w-3.5 h-3.5 animate-pulse" /><span className="text-[9px] font-black font-mono uppercase tracking-widest">Running</span></div>;
    return <div className="flex items-center gap-1.5 text-muted-foreground"><Clock className="w-3.5 h-3.5" /><span className="text-[9px] font-black font-mono uppercase tracking-widest">Pending</span></div>;
}

function DiffLine({ oldL, newL, content, isAdd, isDel }: { oldL?: number, newL?: number, content: string, isAdd?: boolean, isDel?: boolean }) {
    return (
        <div className={`grid grid-cols-[3rem_3rem_1fr] px-4 py-0.5 font-mono ${isAdd ? 'bg-sovereign-teal/10 text-sovereign-teal border-l-4 border-sovereign-teal' : isDel ? 'bg-red-500/10 text-red-500 border-l-4 border-red-500' : 'text-muted-foreground/60 hover:bg-white/5'}`}>
            <div className="opacity-40">{oldL || ''}</div>
            <div className="opacity-40">{newL || ''}</div>
            <div className="whitespace-pre truncate opacity-90">{content}</div>
        </div>
    );
}

function DetailItem({ label, value, icon: Icon }: any) {
    return (
        <div className="p-4 bg-black/40 rounded-2xl border border-glass-border/30 flex items-start gap-4">
            <div className="p-2 rounded-lg bg-sovereign-purple/10">
                <Icon className="w-4 h-4 text-sovereign-purple" />
            </div>
            <div className="flex flex-col overflow-hidden">
                <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest mb-1">{label}</span>
                <span className="text-[10px] font-mono text-foreground font-black uppercase tracking-widest truncate">{value}</span>
            </div>
        </div>
    );
}
