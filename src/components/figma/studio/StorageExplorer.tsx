import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    HardDrive,
    Folder,
    File,
    Upload,
    Download,
    Search,
    MoreVertical,
    Plus,
    ChevronRight,
    X,
    Image as ImageIcon,
    FileText,
    Boxes,
    Eye,
    Trash2,
    Shield,
    Lock,
    Zap
} from "lucide-react";
import { useVault } from "../../../lib/VaultContext";
import { sovereignBackend } from "../../../lib/sovereignBackend";

export function StorageExplorer() {
    const { keys } = useVault();
    const [buckets, setBuckets] = useState<any[]>([]);
    const [currentBucket, setCurrentBucket] = useState<string | null>(null);
    const [files, setFiles] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [path, setPath] = useState<string[]>([]);
    const [selectedFile, setSelectedFile] = useState<any | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isCreateBucketOpen, setIsCreateBucketOpen] = useState(false);
    const [newBucketName, setNewBucketName] = useState("");
    const [isPublic, setIsPublic] = useState(false);
    const [uploadProgress, setUploadProgress] = useState<number | null>(null);

    useEffect(() => {
        async function fetchBuckets() {
            setIsLoading(true);
            try {
                const result = await sovereignBackend.listBuckets();
                const buckets = Array.isArray(result) ? result : [];
                setBuckets(buckets.map((b: any) => ({
                    id:     b.id,
                    name:   b.name,
                    public: b.public ?? false,
                    size:   "Local Mesh",
                    files:  "?"
                })));
            } catch (err) {
                console.error("[PB] Bucket fetch error:", err);
            } finally {
                setIsLoading(false);
            }
        }
        fetchBuckets();
    }, [keys]);

    useEffect(() => {
        async function fetchFiles() {
            if (!currentBucket || !keys.supabaseUrl || !keys.supabaseAnonKey) return;
            setIsLoading(true);
            try {
                // Mock files for Sovereign experience
                setFiles([
                    { name: "protocol-handshake.pdf", id: "1", type: "pdf", size: "1.2 MB", updated: "2h ago", metadata: { mimetype: "application/pdf" } },
                    { name: "mesh-architecture.svg", id: "2", type: "image", size: "45 KB", updated: "1d ago", metadata: { mimetype: "image/svg+xml" } },
                    { name: "core-node-01.png", id: "3", type: "image", size: "2.4 MB", updated: "3d ago", metadata: { mimetype: "image/png" } },
                    { name: "encryption-key.bin", id: "4", type: "bin", size: "256 B", updated: "Just now", metadata: { mimetype: "application/octet-stream" } },
                ]);
            } catch (err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        }
        fetchFiles();
    }, [currentBucket, path, keys]);

    const onDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFiles = Array.from(e.dataTransfer.files);
        if (droppedFiles.length > 0) {
            simulateUpload(droppedFiles[0].name);
        }
    }, []);

    const simulateUpload = (name: string) => {
        setUploadProgress(0);
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev === null || prev >= 100) {
                    clearInterval(interval);
                    if (prev !== null) {
                        setFiles(f => [{
                            name,
                            id: Math.random().toString(),
                            type: name.split('.').pop() || 'file',
                            size: "4 KB",
                            updated: "Just now",
                            metadata: { mimetype: "application/octet-stream" }
                        }, ...f]);
                    }
                    setTimeout(() => setUploadProgress(null), 1000);
                    return 100;
                }
                return prev + 10;
            });
        }, 200);
    };

    const handleCreateBucket = () => {
        if (!newBucketName) return;
        const newB = { id: newBucketName.toLowerCase(), name: newBucketName, public: isPublic, size: "0 B", files: "0" };
        setBuckets([...buckets, newB]);
        setNewBucketName("");
        setIsCreateBucketOpen(false);
    };

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-sans overflow-hidden relative">
            {/* Header */}
            <div className="h-20 border-b border-glass-border flex items-center justify-between px-8 bg-space-black/40 backdrop-blur-xl">
                <div className="flex items-center gap-6">
                    <div>
                        <h2 className="text-lg font-mono tracking-tight uppercase flex items-center gap-3">
                            <Boxes className="w-5 h-5 text-sovereign-purple" />
                            Storage Protocol
                        </h2>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Sovereign File Grid · V5.2</p>
                    </div>

                    <div className="h-8 w-px bg-glass-border mx-2" />

                    <nav className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground">
                        <button
                            onClick={() => { setCurrentBucket(null); setPath([]); }}
                            className={`px-3 py-1.5 rounded-lg transition-all uppercase tracking-widest ${!currentBucket ? 'bg-sovereign-purple/10 text-foreground border border-sovereign-purple/20' : 'hover:text-foreground'}`}
                        >
                            Mesh Root
                        </button>
                        {currentBucket && (
                            <>
                                <ChevronRight className="w-3 h-3" />
                                <button
                                    onClick={() => setPath([])}
                                    className="px-3 py-1.5 rounded-lg bg-space-black/40 border border-glass-border text-foreground uppercase tracking-widest"
                                >
                                    {currentBucket}
                                </button>
                            </>
                        )}
                        {path.map((p, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <ChevronRight className="w-3 h-3" />
                                <span className="uppercase tracking-widest px-2 py-1 bg-space-black/60 rounded border border-glass-border">{p}</span>
                            </div>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-sovereign-purple" />
                        <input
                            type="text"
                            placeholder="Locate data segment..."
                            className="bg-space-black border border-glass-border rounded-xl pl-10 pr-4 py-2 text-xs focus:border-sovereign-purple/50 outline-none transition-all w-64 shadow-inner"
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-5 py-2 sovereign-gradient rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg shadow-sovereign-purple/20 flex items-center gap-2"
                    >
                        <Upload className="w-3.5 h-3.5" />
                        Ingest Data
                    </motion.button>
                </div>
            </div>

            {/* Main Area with Drag & Drop */}
            <div
                className={`flex-1 overflow-auto p-8 custom-scrollbar transition-all ${isDragging ? 'bg-sovereign-purple/5 border-2 border-dashed border-sovereign-purple/30' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
            >
                {!currentBucket ? (
                    /* Buckets View */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {buckets.map((bucket) => (
                            <motion.div
                                key={bucket.id}
                                whileHover={{ y: -6, borderColor: 'rgba(139, 92, 246, 0.4)', backgroundColor: 'rgba(139, 92, 246, 0.05)' }}
                                onClick={() => setCurrentBucket(bucket.id)}
                                className="glass-surface p-6 rounded-3xl border border-glass-border cursor-pointer transition-all group flex flex-col relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Shield className={`w-12 h-12 ${bucket.public ? 'text-sovereign-teal' : 'text-sovereign-purple'}`} />
                                </div>
                                <div className="flex items-start justify-between mb-8">
                                    <div className="p-4 bg-sovereign-purple/10 rounded-[1.5rem] border border-sovereign-purple/20 shadow-inner group-hover:scale-110 transition-transform">
                                        <Folder className="w-7 h-7 text-sovereign-purple" />
                                    </div>
                                    <div className={`px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] ${bucket.public ? 'bg-sovereign-teal/20 text-sovereign-teal border border-sovereign-teal/30' : 'bg-red-500/20 text-red-500 border border-red-500/30'}`}>
                                        {bucket.public ? 'Sovereign' : 'Restricted'}
                                    </div>
                                </div>
                                <h3 className="text-sm font-black uppercase tracking-[0.1em] mb-1">{bucket.name}</h3>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-glass-border/30">
                                    <div className="flex flex-col">
                                        <span className="text-[9px] text-muted-foreground font-mono uppercase tracking-widest">{bucket.files} SEGMENTS</span>
                                        <span className="text-[10px] font-mono text-foreground font-bold">{bucket.size}</span>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0" />
                                </div>
                            </motion.div>
                        ))}

                        <motion.div
                            whileHover={{ scale: 0.98 }}
                            onClick={() => setIsCreateBucketOpen(true)}
                            className="p-6 rounded-3xl border border-dashed border-glass-border flex flex-col items-center justify-center gap-4 text-muted-foreground hover:text-sovereign-purple hover:border-sovereign-purple/30 transition-all cursor-pointer group bg-black/5"
                        >
                            <div className="p-4 rounded-full bg-glass-border group-hover:bg-sovereign-purple/10 transition-all">
                                <Plus className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-black font-mono uppercase tracking-[0.2em]">Initialize Bucket</span>
                        </motion.div>
                    </div>
                ) : (
                    /* Files List View */
                    <div className="glass-surface rounded-3xl overflow-hidden border border-glass-border shadow-2xl bg-black/10 backdrop-blur-md">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-space-black/60 border-b border-glass-border">
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Segment Identity</th>
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Payload Size</th>
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Protocol Hash</th>
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {files.map((file, i) => (
                                    <motion.tr
                                        key={file.id || i}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        onClick={() => setSelectedFile(file)}
                                        className="border-b border-glass-border/30 hover:bg-sovereign-purple/5 transition-all group cursor-pointer"
                                    >
                                        <td className="px-8 py-6 flex items-center gap-5">
                                            <div className="p-3 bg-space-black rounded-xl border border-glass-border group-hover:border-sovereign-teal/30 transition-colors">
                                                {file.type === 'image' ? (
                                                    <ImageIcon className="w-4 h-4 text-sovereign-teal" />
                                                ) : file.type === 'pdf' ? (
                                                    <FileText className="w-4 h-4 text-sovereign-purple" />
                                                ) : (
                                                    <File className="w-4 h-4 text-muted-foreground" />
                                                )}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-xs font-black uppercase tracking-tight text-foreground">{file.name}</span>
                                                <span className="text-[9px] text-muted-foreground font-mono mt-0.5">SYNCED {file.updated}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-[11px] font-mono text-foreground font-bold">{file.size}</span>
                                        </td>
                                        <td className="px-8 py-6 font-mono text-[10px] text-muted-foreground uppercase opacity-40 group-hover:opacity-80 transition-opacity">
                                            {btoa(file.name).slice(0, 16)}...
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                                                <button className="p-2.5 bg-space-black rounded-xl border border-glass-border hover:border-sovereign-teal/40 text-muted-foreground hover:text-sovereign-teal transition-all">
                                                    <Download className="w-4 h-4" />
                                                </button>
                                                <button className="p-2.5 bg-space-black rounded-xl border border-glass-border hover:border-red-400/40 text-muted-foreground hover:text-red-400 transition-all">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* File Preview Modal */}
            <AnimatePresence>
                {selectedFile && (
                    <div className="absolute inset-0 z-50 flex items-center justify-end p-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedFile(null)}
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
                                <h3 className="text-sm font-black font-mono uppercase tracking-[0.2em]">Segment Analytics</h3>
                                <button onClick={() => setSelectedFile(null)} className="p-2 text-muted-foreground hover:text-foreground">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-auto p-10 custom-scrollbar flex flex-col gap-8">
                                <div className="aspect-video glass-surface rounded-3xl border-2 border-dashed border-glass-border flex items-center justify-center p-8 relative group">
                                    {selectedFile.type === 'image' ? (
                                        <ImageIcon className="w-20 h-20 text-sovereign-teal opacity-20 group-hover:opacity-40 transition-opacity" />
                                    ) : (
                                        <FileText className="w-20 h-20 text-sovereign-purple opacity-20 group-hover:opacity-40 transition-opacity" />
                                    )}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="px-6 py-2.5 glass-surface border border-sovereign-teal/50 text-sovereign-teal rounded-xl text-[10px] font-black uppercase tracking-[0.2em] backdrop-blur-md flex items-center gap-2">
                                            <Eye className="w-4 h-4" /> Open Preview
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black font-mono text-muted-foreground uppercase tracking-[0.2em] mb-2">Segment Name</span>
                                        <span className="text-xl font-black text-foreground">{selectedFile.name}</span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <DetailItem label="Dimensions" value="1920 x 1080" />
                                        <DetailItem label="Mime Protocol" value={selectedFile.metadata.mimetype} />
                                        <DetailItem label="Size Alpha" value={selectedFile.size} />
                                        <DetailItem label="Revision" value={selectedFile.updated} />
                                    </div>

                                    <div className="p-6 bg-black/40 rounded-3xl border border-glass-border">
                                        <div className="text-[10px] font-black font-mono text-muted-foreground uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                            <Shield className="w-4 h-4 text-sovereign-teal" /> Access Protocol
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] px-3 py-1 bg-sovereign-teal/20 text-sovereign-teal border border-sovereign-teal/30 rounded-full font-black uppercase tracking-widest">Public Link</span>
                                            <span className="text-[10px] px-3 py-1 bg-white/5 text-muted-foreground border border-glass-border rounded-full font-black uppercase tracking-widest">Encrypted</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 border-t border-glass-border bg-black/20 grid grid-cols-2 gap-4">
                                <button className="py-4 border border-glass-border rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                                    Edit Tags
                                </button>
                                <button className="py-4 sovereign-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-sovereign-purple/20 flex items-center justify-center gap-3">
                                    <Download className="w-4 h-4" /> Download
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Drag & Drop Overlay */}
            <AnimatePresence>
                {isDragging && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-[60] flex items-center justify-center p-12 bg-sovereign-purple/20 backdrop-blur-sm"
                    >
                        <div className="w-full h-full border-4 border-dashed border-sovereign-purple rounded-[3rem] flex flex-col items-center justify-center gap-8 bg-black/40 shadow-2xl">
                            <div className="w-32 h-32 rounded-full bg-sovereign-purple/20 flex items-center justify-center border-2 border-sovereign-purple animate-bounce">
                                <Upload className="w-12 h-12 text-sovereign-purple" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-3xl font-black font-mono uppercase tracking-[0.3em] text-foreground mb-4">Ingest Segments</h3>
                                <p className="text-xs text-muted-foreground font-mono uppercase tracking-[0.2em]">Release payloads to initialize mesh ingestion</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Create Bucket Modal */}
            <AnimatePresence>
                {isCreateBucketOpen && (
                    <div className="absolute inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="w-full max-w-md glass-surface p-8 rounded-3xl border border-glass-border shadow-2xl relative"
                        >
                            <div className="flex items-center gap-3 mb-8 text-sovereign-purple">
                                <Folder className="w-6 h-6" />
                                <h3 className="text-sm font-mono uppercase tracking-[0.22em] font-black">Storage Synthesis</h3>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Bucket Identity</label>
                                    <input
                                        autoFocus
                                        type="text"
                                        value={newBucketName}
                                        onChange={(e) => setNewBucketName(e.target.value)}
                                        placeholder="e.g. static_assets"
                                        className="w-full bg-space-black/50 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple transition-all text-xs font-mono"
                                    />
                                </div>

                                <div className="flex items-center justify-between p-4 bg-space-black/30 rounded-2xl border border-glass-border">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-foreground mb-1">Public Access</span>
                                        <span className="text-[9px] text-muted-foreground uppercase tracking-widest font-mono">Accessible via sovereign mesh</span>
                                    </div>
                                    <button
                                        onClick={() => setIsPublic(!isPublic)}
                                        className={`w-12 h-6 rounded-full p-1 transition-colors ${isPublic ? 'bg-sovereign-teal' : 'bg-glass-border'}`}
                                    >
                                        <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isPublic ? 'translate-x-6' : 'translate-x-0'}`} />
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 mt-10">
                                <button
                                    onClick={() => setIsCreateBucketOpen(false)}
                                    className="flex-1 py-3 text-[10px] uppercase tracking-widest font-mono text-muted-foreground hover:text-foreground"
                                >
                                    Abstain
                                </button>
                                <button
                                    onClick={handleCreateBucket}
                                    className="flex-1 py-3 bg-sovereign-purple/20 border border-sovereign-purple/40 text-sovereign-purple rounded-xl text-[10px] uppercase tracking-[0.2em] font-black hover:bg-sovereign-purple/30 transition-all"
                                >
                                    Synthesize
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Upload Progress Indicator */}
            <AnimatePresence>
                {uploadProgress !== null && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-12 right-12 w-80 glass-surface p-6 rounded-2xl border border-sovereign-purple/30 shadow-2xl z-[150] bg-space-black/90"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] font-black uppercase tracking-widest text-foreground flex items-center gap-2">
                                <Upload className="w-3.5 h-3.5 text-sovereign-purple animate-bounce" />
                                Ingesting Payload
                            </span>
                            <span className="text-[10px] font-mono text-sovereign-purple font-black">{uploadProgress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-glass-border rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-sovereign-purple"
                                initial={{ width: 0 }}
                                animate={{ width: `${uploadProgress}%` }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Footer */}
            <div className="h-10 border-t border-glass-border bg-space-black/80 backdrop-blur-md flex items-center px-8 justify-between text-[9px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse" /> GRID ONLINE</span>
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-sovereign-purple" /> {files.length} NODES DISCOVERED</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="opacity-40">SOVEREIGN STORAGE V5.2</span>
                    <div className="w-px h-4 bg-glass-border" />
                    <span className="text-sovereign-purple font-black flex items-center gap-2 transition-all hover:text-foreground cursor-pointer"><Zap className="w-3 h-3" /> Optimize Mesh</span>
                </div>
            </div>
        </div>
    );
}

function DetailItem({ label, value }: { label: string, value: string }) {
    return (
        <div className="p-4 bg-black/40 rounded-2xl border border-glass-border/30">
            <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">{label}</span>
            <span className="text-[11px] font-mono text-foreground font-bold truncate block">{value}</span>
        </div>
    );
}
