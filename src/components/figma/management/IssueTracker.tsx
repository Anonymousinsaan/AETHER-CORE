import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    Plus,
    Filter,
    MoreHorizontal,
    CheckSquare,
    MessageSquare,
    Paperclip,
    Clock,
    ChevronRight,
    X,
    User,
    Tag,
    Zap,
    LayoutGrid,
    List
} from "lucide-react";

interface Issue {
    id: string;
    title: string;
    description: string;
    status: 'backlog' | 'todo' | 'in-progress' | 'done';
    priority: 'low' | 'medium' | 'high' | 'critical';
    assignee: string;
    comments: number;
    attachments: number;
    tags: string[];
}

const initialIssues: Issue[] = [
    {
        id: "SOV-101",
        title: "Initialize Secure Mesh Protocol",
        description: "Implement the handshaking logic between local nodes and the sovereign cloud.",
        status: 'in-progress',
        priority: 'high',
        assignee: "Alpha",
        comments: 12,
        attachments: 2,
        tags: ["core", "security"]
    },
    {
        id: "SOV-102",
        title: "Optimize NIA Inference Latency",
        description: "Reduce the response time for local model inference by 25%.",
        status: 'todo',
        priority: 'critical',
        assignee: "Omega",
        comments: 4,
        attachments: 0,
        tags: ["ai", "performance"]
    },
    {
        id: "SOV-103",
        title: "Refactor Vault Middleware",
        description: "Standardize how components access the Sovereign Vault via Context.",
        status: 'backlog',
        priority: 'medium',
        assignee: "Vesper",
        comments: 0,
        attachments: 1,
        tags: ["architecture"]
    },
    {
        id: "SOV-104",
        title: "Finalize Studio UI Assets",
        description: "Export all SVG icons and glassmorphism palettes for the Studio module.",
        status: 'done',
        priority: 'low',
        assignee: "Alpha",
        comments: 24,
        attachments: 8,
        tags: ["ui", "studio"]
    },
];

export function IssueTracker() {
    const [issues, setIssues] = useState<Issue[]>(initialIssues);
    const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
    const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newIssue, setNewIssue] = useState<Partial<Issue>>({
        title: "",
        description: "",
        status: 'todo',
        priority: 'medium',
        assignee: "Alpha"
    });

    const getIssuesByStatus = (status: Issue['status']) => issues.filter(i => i.status === status);

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden relative">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-space-black/40 backdrop-blur-xl">
                <div className="flex items-center gap-6">
                    <div>
                        <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                            <CheckSquare className="w-5 h-5 text-sovereign-purple" />
                            Sovereign Logistics
                        </h2>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Project Oversight · Mesh Coordination</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex bg-space-black/40 p-1 rounded-xl border border-glass-border mr-2">
                        <button
                            onClick={() => setViewMode('kanban')}
                            className={`p-2 rounded-lg transition-all ${viewMode === 'kanban' ? 'bg-sovereign-purple/10 text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            <LayoutGrid className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-sovereign-purple/10 text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            <List className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="relative group">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="bg-space-black border border-glass-border rounded-xl pl-10 pr-4 py-2 text-xs focus:border-sovereign-purple/50 outline-none transition-all w-64 shadow-inner"
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsCreateModalOpen(true)}
                        className="flex items-center gap-3 sovereign-gradient text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg shadow-sovereign-purple/20"
                    >
                        <Plus className="w-4 h-4" />
                        Create Issue
                    </motion.button>
                </div>
            </div>

            {/* Kanban Board */}
            <div className="flex-1 overflow-auto p-8 custom-scrollbar">
                <AnimatePresence mode="wait">
                    {viewMode === 'kanban' ? (
                        <motion.div
                            key="kanban"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="flex gap-6 h-full min-w-max pb-4"
                        >
                            <KanbanColumn status="backlog" label="Backlog" issues={getIssuesByStatus('backlog')} onIssueClick={setSelectedIssue} />
                            <KanbanColumn status="todo" label="To Do" issues={getIssuesByStatus('todo')} onIssueClick={setSelectedIssue} />
                            <KanbanColumn status="in-progress" label="In Progress" issues={getIssuesByStatus('in-progress')} onIssueClick={setSelectedIssue} />
                            <KanbanColumn status="done" label="Completed" issues={getIssuesByStatus('done')} onIssueClick={setSelectedIssue} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="list"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="glass-surface rounded-3xl overflow-hidden border border-glass-border shadow-2xl bg-black/10 backdrop-blur-md"
                        >
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-space-black/60 border-b border-glass-border">
                                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Issue Identity</th>
                                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono text-center">Priority</th>
                                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono text-center">Status</th>
                                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Assignee</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {issues.map((issue, i) => (
                                        <tr
                                            key={issue.id}
                                            onClick={() => setSelectedIssue(issue)}
                                            className="border-b border-glass-border/30 hover:bg-sovereign-purple/5 transition-all group cursor-pointer"
                                        >
                                            <td className="px-8 py-5 flex items-center gap-4">
                                                <span className="text-[10px] font-mono text-sovereign-purple font-black">{issue.id}</span>
                                                <span className="text-xs font-black uppercase tracking-tight text-foreground truncate max-w-[300px]">{issue.title}</span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex justify-center">
                                                    <PriorityBadge priority={issue.priority} />
                                                </div>
                                            </td>
                                            <td className="px-8 py-5 text-center">
                                                <span className="text-[9px] font-mono uppercase text-muted-foreground tracking-widest">{issue.status.replace('-', ' ')}</span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-6 h-6 rounded-full bg-sovereign-purple/10 flex items-center justify-center border border-sovereign-purple/20">
                                                        <User className="w-3 h-3 text-sovereign-purple" />
                                                    </div>
                                                    <span className="text-[10px] font-mono text-foreground font-bold">{issue.assignee}</span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Issue Detail Sidebar */}
            <AnimatePresence>
                {selectedIssue && (
                    <div className="absolute inset-0 z-50 flex items-center justify-end p-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedIssue(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ x: 400, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 400, opacity: 0 }}
                            className="relative w-full max-w-lg h-full glass-surface rounded-[2.5rem] border border-glass-border shadow-2xl bg-space-black/60 flex flex-col overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 sovereign-gradient opacity-60" />
                            <div className="p-8 border-b border-glass-border flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-mono font-black text-sovereign-purple">{selectedIssue.id}</span>
                                    <h3 className="text-xs font-black font-mono uppercase tracking-[0.2em]">Operations Detail</h3>
                                </div>
                                <button onClick={() => setSelectedIssue(null)} className="p-2 text-muted-foreground hover:text-foreground">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-auto p-10 custom-scrollbar space-y-8">
                                <div className="space-y-4">
                                    <h2 className="text-2xl font-black text-foreground">{selectedIssue.title}</h2>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedIssue.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-white/5 border border-glass-border rounded-lg text-[9px] font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                                                <Tag className="w-3 h-3 text-sovereign-teal" /> {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="p-6 bg-black/40 rounded-3xl border border-glass-border/30 space-y-4 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <Zap className="w-12 h-12 text-sovereign-purple" />
                                    </div>
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Description Protocol</h4>
                                    <p className="text-xs leading-relaxed text-foreground opacity-90 font-mono tracking-tight">
                                        {selectedIssue.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <DetailItem
                                        label="Authority"
                                        value={selectedIssue.assignee}
                                        icon={User}
                                        color="purple"
                                        onEdit={(val: string) => {
                                            setIssues(issues.map(i => i.id === selectedIssue.id ? { ...i, assignee: val } : i));
                                            setSelectedIssue({ ...selectedIssue, assignee: val });
                                        }}
                                    />
                                    <DetailItem
                                        label="Priority"
                                        value={selectedIssue.priority}
                                        icon={Zap}
                                        color="teal"
                                        isPriority
                                        onEdit={(val: any) => {
                                            setIssues(issues.map(i => i.id === selectedIssue.id ? { ...i, priority: val } : i));
                                            setSelectedIssue({ ...selectedIssue, priority: val });
                                        }}
                                    />
                                    <DetailItem
                                        label="Phase"
                                        value={selectedIssue.status}
                                        icon={Clock}
                                        color="purple"
                                        onEdit={(val: any) => {
                                            setIssues(issues.map(i => i.id === selectedIssue.id ? { ...i, status: val } : i));
                                            setSelectedIssue({ ...selectedIssue, status: val });
                                        }}
                                    />
                                    <DetailItem label="Mesh Links" value={selectedIssue.attachments.toString()} icon={Paperclip} color="teal" />
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                                        <MessageSquare className="w-4 h-4" /> Discussion Grid ({selectedIssue.comments})
                                    </h4>
                                    <div className="space-y-4 pl-4 border-l border-glass-border/30">
                                        <div className="p-4 bg-white/5 rounded-2xl border border-glass-border/10">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-[10px] font-mono font-black uppercase text-sovereign-purple">NIA-Core</span>
                                                <span className="text-[8px] font-mono text-muted-foreground">2m ago</span>
                                            </div>
                                            <p className="text-[11px] font-mono text-muted-foreground leading-relaxed">Optimization protocol suggested. Reducing redundancy in mesh handshake.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 border-t border-glass-border bg-black/20 grid grid-cols-2 gap-4">
                                <button className="py-4 border border-glass-border rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                                    Link Node
                                </button>
                                <button className="py-4 sovereign-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-sovereign-purple/20 flex items-center justify-center gap-3">
                                    Approve Change
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Create Issue Modal */}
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
                                    <Plus className="w-5 h-5 text-sovereign-purple" />
                                    Segment Synthesis
                                </h3>
                                <button onClick={() => setIsCreateModalOpen(false)} className="p-2 text-muted-foreground hover:text-white"><X className="w-6 h-6" /></button>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Title Protocol</label>
                                    <input
                                        autoFocus
                                        type="text"
                                        value={newIssue.title || ''}
                                        onChange={(e) => setNewIssue({ ...newIssue, title: e.target.value })}
                                        placeholder="e.g. Deploy Edge Mesh Node"
                                        className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Operations Directive</label>
                                    <textarea
                                        value={newIssue.description || ''}
                                        onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                                        placeholder="Detailed protocol instructions..."
                                        className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono h-32 resize-none uppercase tracking-widest"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Priority Tier</label>
                                        <select
                                            value={newIssue.priority}
                                            onChange={(e) => setNewIssue({ ...newIssue, priority: e.target.value as any })}
                                            className="w-full bg-space-black/80 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono appearance-none capitalize shadow-inner"
                                        >
                                            {['low', 'medium', 'high', 'critical'].map(p => <option key={p} className="bg-space-black" value={p}>{p}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Authority</label>
                                        <select
                                            value={newIssue.assignee}
                                            onChange={(e) => setNewIssue({ ...newIssue, assignee: e.target.value })}
                                            className="w-full bg-space-black/80 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono appearance-none capitalize shadow-inner"
                                        >
                                            {['Alpha', 'Omega', 'Vesper'].map(a => <option key={a} className="bg-space-black" value={a}>{a}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 mt-10">
                                <button
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="flex-1 py-4 border border-glass-border rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:bg-white/5 transition-colors"
                                >Cancel</button>
                                <button
                                    onClick={() => {
                                        const id = `SOV-${100 + issues.length + 1}`;
                                        setIssues([...issues, { ...newIssue as Issue, id, status: 'backlog', comments: 0, attachments: 0, tags: ['new'] }]);
                                        setIsCreateModalOpen(false);
                                        setNewIssue({ title: "", description: "", status: 'todo', priority: 'medium', assignee: 'Alpha' });
                                    }}
                                    className="flex-1 py-4 sovereign-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-sovereign-purple/20 transition-all"
                                >Synthesize</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Footer Stats */}
            <div className="h-10 border-t border-glass-border bg-space-black/80 backdrop-blur-md flex items-center px-8 justify-between text-[9px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2 font-black"><div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse" /> Grid Active: {issues.length} Issues</span>
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-sovereign-purple shadow-[0_0_8px_rgba(139,92,246,0.5)]" /> NIA Oversight Enabled</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="opacity-40">Protocol Management V1.0.4</span>
                    <div className="w-px h-4 bg-glass-border" />
                    <button className="text-sovereign-purple font-black hover:text-foreground transition-all flex items-center gap-2 uppercase">
                        Generate Report
                    </button>
                </div>
            </div>
        </div>
    );
}

function KanbanColumn({ status, label, issues, onIssueClick }: { status: string, label: string, issues: Issue[], onIssueClick: (i: Issue) => void }) {
    return (
        <div className="w-80 flex flex-col gap-4">
            <div className="flex items-center justify-between px-2 mb-2">
                <div className="flex items-center gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full ${status === 'done' ? 'bg-sovereign-teal' :
                        status === 'in-progress' ? 'bg-sovereign-purple' :
                            'bg-muted-foreground/40'
                        }`} />
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground">{label}</h3>
                    <span className="text-[10px] font-mono text-muted-foreground bg-glass-border/30 px-2 py-0.5 rounded-lg">{issues.length}</span>
                </div>
                <button className="text-muted-foreground hover:text-foreground"><MoreHorizontal className="w-4 h-4" /></button>
            </div>

            <div className="flex-1 space-y-4 custom-scrollbar overflow-y-auto pr-1">
                {issues.map((issue) => (
                    <motion.div
                        key={issue.id}
                        whileHover={{ y: -4, borderColor: 'rgba(139, 92, 246, 0.4)' }}
                        onClick={() => onIssueClick(issue)}
                        className="glass-surface p-5 rounded-2xl border border-glass-border cursor-pointer transition-all group relative overflow-hidden bg-gradient-to-br from-white/5 to-transparent"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <span className="text-[10px] font-mono font-black text-sovereign-purple opacity-40 group-hover:opacity-100 transition-opacity">{issue.id}</span>
                            <PriorityBadge priority={issue.priority} />
                        </div>
                        <h4 className="text-xs font-black uppercase tracking-tight text-foreground leading-relaxed mb-6 group-hover:text-sovereign-purple transition-colors">
                            {issue.title}
                        </h4>

                        <div className="flex items-center justify-between pt-4 border-t border-glass-border/30">
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-lg bg-sovereign-purple/10 flex items-center justify-center border border-sovereign-purple/20">
                                    <User className="w-3.5 h-3.5 text-sovereign-purple" />
                                </div>
                                <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest">{issue.assignee}</span>
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground text-[9px]">
                                {issue.comments > 0 && <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {issue.comments}</span>}
                                {issue.attachments > 0 && <span className="flex items-center gap-1"><Paperclip className="w-3 h-3" /> {issue.attachments}</span>}
                            </div>
                        </div>
                    </motion.div>
                ))}

                <button className="w-full py-4 border border-dashed border-glass-border rounded-2xl flex items-center justify-center gap-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground hover:text-sovereign-purple hover:border-sovereign-purple/30 transition-all bg-black/5 group">
                    <Plus className="w-4 h-4 group-hover:scale-125 transition-transform" /> Add Segment
                </button>
            </div>
        </div>
    );
}

function PriorityBadge({ priority }: { priority: Issue['priority'] }) {
    const colors = {
        low: 'bg-glass-border/30 text-muted-foreground',
        medium: 'bg-sovereign-teal/20 text-sovereign-teal border-sovereign-teal/30',
        high: 'bg-sovereign-purple/20 text-sovereign-purple border-sovereign-purple/30',
        critical: 'bg-red-500/20 text-red-500 border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
    };

    return (
        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border border-transparent ${colors[priority]}`}>
            {priority}
        </span>
    );
}

function DetailItem({ label, value, icon: Icon, color, isPriority, onEdit }: any) {
    const isEditable = !!onEdit;
    const [isEditing, setIsEditing] = useState(false);

    return (
        <div className="p-4 bg-black/40 rounded-2xl border border-glass-border/30 flex items-start gap-4 group relative">
            <div className={`p-2 rounded-lg bg-${color === 'teal' ? 'sovereign-teal' : 'sovereign-purple'}/10`}>
                <Icon className={`w-4 h-4 text-${color === 'teal' ? 'sovereign-teal' : 'sovereign-purple'}`} />
            </div>
            <div className="flex flex-col flex-1">
                <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest mb-1">{label}</span>
                {isEditing ? (
                    label === 'Authority' ? (
                        <select
                            autoFocus
                            onBlur={() => setIsEditing(false)}
                            onChange={(e) => { onEdit(e.target.value); setIsEditing(false); }}
                            className="bg-space-black border border-glass-border rounded px-2 py-1 text-[10px] font-mono outline-none"
                            value={value}
                        >
                            {['Alpha', 'Omega', 'Vesper'].map(a => <option key={a} value={a}>{a}</option>)}
                        </select>
                    ) : label === 'Phase' ? (
                        <select
                            autoFocus
                            onBlur={() => setIsEditing(false)}
                            onChange={(e) => { onEdit(e.target.value); setIsEditing(false); }}
                            className="bg-space-black border border-glass-border rounded px-2 py-1 text-[10px] font-mono outline-none"
                            value={value}
                        >
                            {['backlog', 'todo', 'in-progress', 'done'].map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    ) : label === 'Priority' ? (
                        <select
                            autoFocus
                            onBlur={() => setIsEditing(false)}
                            onChange={(e) => { onEdit(e.target.value); setIsEditing(false); }}
                            className="bg-space-black border border-glass-border rounded px-2 py-1 text-[10px] font-mono outline-none"
                            value={value}
                        >
                            {['low', 'medium', 'high', 'critical'].map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                    ) : null
                ) : (
                    <div className="flex items-center justify-between">
                        {isPriority ? <PriorityBadge priority={value} /> : <span className="text-[10px] font-mono text-foreground font-black uppercase tracking-widest">{value.replace('-', ' ')}</span>}
                        {isEditable && <button onClick={() => setIsEditing(true)} className="opacity-0 group-hover:opacity-100 transition-opacity text-[8px] uppercase tracking-widest text-sovereign-purple font-black">Edit</button>}
                    </div>
                )}
            </div>
        </div>
    );
}
