import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FileText,
    Search,
    Plus,
    ChevronRight,
    Clock,
    User,
    BookOpen,
    Hash,
    MoreVertical,
    Share2,
    Lock,
    X,
    Edit3
} from "lucide-react";

interface KnowledgePage {
    id: string;
    title: string;
    excerpt: string;
    author: string;
    updated: string;
    category: "Architecture" | "Operations" | "Security" | "Guides";
    isLocked: boolean;
}

const initialPages: KnowledgePage[] = [
    {
        id: "PAGE-001",
        title: "Mesh Handshake Protocol",
        excerpt: "Detailed specification of the node-to-node cryptographic handshake used in the Sovereign Mesh.",
        author: "Alpha",
        updated: "2h ago",
        category: "Architecture",
        isLocked: true
    },
    {
        id: "PAGE-002",
        title: "Vault Recovery Procedures",
        excerpt: "Emergency protocols for manual key retrieval in the event of a total grid blackout.",
        author: "Omega",
        updated: "Yesterday",
        category: "Security",
        isLocked: true
    },
    {
        id: "PAGE-003",
        title: "Edge Function Deployment Guide",
        excerpt: "Standard operating procedures for pushing Deno-based logic to the distributed fleet.",
        author: "Vesper",
        updated: "3 days ago",
        category: "Guides",
        isLocked: false
    },
    {
        id: "PAGE-004",
        title: "Fleet Scaling Limits",
        excerpt: "Current architectural boundaries for the Ship orchestration layer and node affinity rules.",
        author: "Alpha",
        updated: "1 week ago",
        category: "Operations",
        isLocked: false
    }
];

export function Pages() {
    const [pages, setPages] = useState<KnowledgePage[]>(initialPages);
    const [activeCategory, setActiveCategory] = useState<string>("All");
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newPage, setNewPage] = useState<Partial<KnowledgePage>>({
        title: "",
        excerpt: "",
        category: "Architecture"
    });

    const categories = ["All", "Architecture", "Operations", "Security", "Guides"];

    const filteredPages = activeCategory === "All" 
        ? pages 
        : pages.filter(p => p.category === activeCategory);

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden relative">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-space-black/40 backdrop-blur-xl">
                <div className="flex items-center gap-6">
                    <div>
                        <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                            <FileText className="w-5 h-5 text-sovereign-purple" />
                            Knowledge Mesh
                        </h2>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Project Documentation · Technical Specs</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search knowledge segments..."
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
                        Draft segment
                    </motion.button>
                </div>
            </div>

            {/* Category Filter */}
            <div className="h-14 border-b border-glass-border bg-black/20 flex items-center px-8 gap-8 overflow-x-auto custom-scrollbar">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`text-[9px] font-black uppercase tracking-[0.2em] transition-all relative ${
                            activeCategory === cat ? "text-sovereign-purple" : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                        {cat}
                        {activeCategory === cat && (
                            <motion.div layoutId="cat-indicator" className="absolute -bottom-5 left-0 w-full h-0.5 bg-sovereign-purple shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
                        )}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-auto p-8 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredPages.map((page, i) => (
                        <motion.div
                            key={page.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="glass-surface p-8 rounded-[2.5rem] border border-glass-border bg-black/10 hover:border-sovereign-purple/30 transition-all group flex flex-col relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity">
                                <BookOpen className="w-20 h-20 text-sovereign-purple" />
                            </div>

                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="px-2 py-1 bg-sovereign-purple/10 border border-sovereign-purple/20 rounded-lg text-[8px] font-black text-sovereign-purple uppercase tracking-widest font-mono">
                                        {page.category}
                                    </div>
                                    <span className="text-[9px] font-mono text-muted-foreground uppercase">{page.id}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    {page.isLocked && <Lock className="w-3.5 h-3.5 text-muted-foreground/40" />}
                                    <button className="p-2 text-muted-foreground hover:text-foreground transition-colors"><MoreVertical className="w-4 h-4" /></button>
                                </div>
                            </div>

                            <div className="flex-1 mb-8">
                                <h3 className="text-sm font-black text-white uppercase tracking-widest mb-3 group-hover:text-sovereign-purple transition-colors">{page.title}</h3>
                                <p className="text-[10px] text-muted-foreground leading-relaxed uppercase tracking-tight line-clamp-2">
                                    {page.excerpt}
                                </p>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-glass-border/30">
                                <div className="flex items-center gap-6 text-[8px] font-mono text-muted-foreground uppercase tracking-widest">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-lg bg-black/40 border border-glass-border flex items-center justify-center">
                                            <User className="w-3 h-3" />
                                        </div>
                                        <span>BY {page.author}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-3 h-3" />
                                        <span>{page.updated}</span>
                                    </div>
                                </div>
                                <button className="p-2 bg-white/5 border border-glass-border rounded-xl text-muted-foreground hover:text-sovereign-purple hover:border-sovereign-purple/30 transition-all">
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    ))}

                    <motion.button
                        whileHover={{ scale: 1.01, borderColor: "rgba(139, 92, 246, 0.5)" }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setIsCreateModalOpen(true)}
                        className="glass-surface border-2 border-dashed border-glass-border rounded-[2.5rem] bg-black/10 flex flex-col items-center justify-center gap-4 text-muted-foreground hover:text-sovereign-purple transition-all min-h-[220px]"
                    >
                        <div className="p-4 bg-white/5 rounded-2xl border border-glass-border group-hover:border-sovereign-purple/30">
                            <Plus className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Synthesize New Segment</span>
                    </motion.button>
                </div>
            </div>

            {/* Create Page Modal */}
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
                                    <Edit3 className="w-5 h-5 text-sovereign-purple" />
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
                                        value={newPage.title}
                                        onChange={(e) => setNewPage({...newPage, title: e.target.value})}
                                        placeholder="e.g. Mesh Consistency Policy"
                                        className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono font-bold"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Classification</label>
                                        <select 
                                            value={newPage.category}
                                            onChange={(e) => setNewPage({...newPage, category: e.target.value as any})}
                                            className="w-full bg-space-black border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono appearance-none"
                                        >
                                            {categories.slice(1).map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Author</label>
                                        <input 
                                            type="text"
                                            value="Alpha"
                                            disabled
                                            className="w-full bg-black/40 border border-glass-border rounded-xl px-4 py-3 outline-none text-xs font-mono opacity-60"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Segment Digest</label>
                                    <textarea 
                                        value={newPage.excerpt}
                                        onChange={(e) => setNewPage({...newPage, excerpt: e.target.value})}
                                        placeholder="Technical summary of the knowledge segment..."
                                        className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple/50 transition-all text-xs font-mono h-24 resize-none"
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
                                        const id = `PAGE-${String(pages.length + 1).padStart(3, '0')}`;
                                        setPages([...pages, { ...newPage as KnowledgePage, id, author: "Alpha", updated: "Just now", isLocked: false }]);
                                        setIsCreateModalOpen(false);
                                        setNewPage({ title: "", excerpt: "", category: "Architecture" });
                                    }}
                                    className="flex-1 py-4 sovereign-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-sovereign-purple/20 transition-all"
                                >Synthesize</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="h-10 glass-surface border-t border-glass-border flex items-center justify-between px-8 text-[9px] font-mono text-muted-foreground uppercase tracking-widest">
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2 font-black"><Hash className="w-3 h-3 text-sovereign-purple" /> {pages.length} Segments Synced</span>
                    <span className="flex items-center gap-2 font-black"><Share2 className="w-3 h-3 text-sovereign-teal" /> Mesh Distribution Active</span>
                </div>
            </div>
        </div>
    );
}
