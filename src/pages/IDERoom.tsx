import { useState, useMemo, useEffect } from "react";
import Editor from "@monaco-editor/react";
import {
    Code2,
    Folder,
    FileCode,
    ChevronRight,
    ChevronDown,
    RefreshCw,
    Plus,
    GitBranch,
    Save
} from "lucide-react";
import { cn } from "../lib/utils";
import { readDir, readTextFile, writeTextFile, BaseDirectory, mkdir, remove } from "@tauri-apps/plugin-fs";
import { useProjects } from "../lib/ProjectContext";

interface FileNode {
    name: string;
    type: "file" | "folder";
    path: string;
    children?: FileNode[];
    content?: string;
    language?: string;
}

export function IDERoom() {
    const { activeProject } = useProjects();
    const [files, setFiles] = useState<FileNode[]>([]);
    const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
    const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(false);
    const [creating, setCreating] = useState<{ type: 'file' | 'folder', parentPath: string } | null>(null);
    const [newName, setNewName] = useState("");

    // Map file extensions to Monaco languages
    const getLanguage = (fileName: string) => {
        const ext = fileName.split(".").pop()?.toLowerCase();
        switch (ext) {
            case "ts":
            case "tsx": return "typescript";
            case "js":
            case "jsx": return "javascript";
            case "json": return "json";
            case "css": return "css";
            case "md": return "markdown";
            case "rs": return "rust";
            case "toml": return "toml";
            default: return "plaintext";
        }
    };

    const loadFiles = async () => {
        try {
            setLoading(true);
            const entries = await readDir(".", { baseDir: BaseDirectory.AppLocalData });

            const nodes: FileNode[] = entries.map(entry => ({
                name: entry.name,
                type: entry.isDirectory ? "folder" : "file",
                path: entry.name, // Relative to BaseDirectory
                language: getLanguage(entry.name),
                children: entry.isDirectory ? [] : undefined
            }));
            setFiles(nodes);
        } catch (err) {
            console.error("FS error:", err);
            setFiles([
                { name: "src", type: "folder", path: "src", children: [] },
                { name: "package.json", type: "file", path: "package.json", language: "json" }
            ]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadFiles();
    }, []);

    const toggleFolder = async (node: FileNode) => {
        const next = new Set(expandedFolders);
        if (next.has(node.path)) {
            next.delete(node.path);
        } else {
            next.add(node.path);
            if (node.type === "folder" && (!node.children || node.children.length === 0)) {
                try {
                    const entries = await readDir(node.path, { baseDir: BaseDirectory.AppLocalData });
                    const children: FileNode[] = entries.map(e => ({
                        name: e.name,
                        type: e.isDirectory ? "folder" : "file",
                        path: `${node.path}/${e.name}`,
                        language: getLanguage(e.name),
                        children: e.isDirectory ? [] : undefined
                    }));

                    const updateNodeChildren = (nodes: FileNode[], targetPath: string, newChildren: FileNode[]): FileNode[] => {
                        return nodes.map(n => {
                            if (n.path === targetPath) return { ...n, children: newChildren };
                            if (n.children) return { ...n, children: updateNodeChildren(n.children, targetPath, newChildren) };
                            return n;
                        });
                    };
                    setFiles(prev => updateNodeChildren(prev, node.path, children));
                } catch (err) {
                    console.error("Error loading folder contents:", err);
                }
            }
        }
        setExpandedFolders(next);
    };

    const handleFileSelect = async (node: FileNode) => {
        if (node.type === "file") {
            try {
                const content = await readTextFile(node.path, { baseDir: BaseDirectory.AppLocalData });
                setSelectedFile({ ...node, content });
            } catch (err) {
                console.error("Error reading file:", err);
            }
        }
    };

    const handleSave = async () => {
        if (selectedFile && selectedFile.content) {
            try {
                await writeTextFile(selectedFile.path, selectedFile.content, { baseDir: BaseDirectory.AppLocalData });
                console.log("File saved:", selectedFile.path);
            } catch (err) {
                console.error("Error saving file:", err);
            }
        }
    };

    const createFile = async (parentPath: string, name: string) => {
        const path = parentPath ? `${parentPath}/${name}` : name;
        try {
            await writeTextFile(path, "", { baseDir: BaseDirectory.AppLocalData });
            setCreating(null);
            setNewName("");
            loadFiles();
        } catch (err) {
            console.error("Error creating file:", err);
        }
    };

    const createFolder = async (parentPath: string, name: string) => {
        const path = parentPath ? `${parentPath}/${name}` : name;
        try {
            await mkdir(path, { baseDir: BaseDirectory.AppLocalData, recursive: true });
            setCreating(null);
            setNewName("");
            loadFiles();
        } catch (err) {
            console.error("Error creating folder:", err);
        }
    };

    const renderTree = (nodes: FileNode[]) => {
        return nodes.map((node) => {
            const isExpanded = expandedFolders.has(node.path);
            const isSelected = selectedFile?.path === node.path;

            if (node.type === "folder") {
                return (
                    <div key={node.path}>
                        <button
                            onClick={() => toggleFolder(node)}
                            className="w-full flex items-center gap-2 px-2 py-1 hover:bg-white/5 rounded transition-colors text-slate-400 hover:text-slate-200 text-xs text-left"
                        >
                            {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                            <Folder className="w-3.5 h-3.5 text-brand/60" />
                            <span className="truncate">{node.name}</span>
                        </button>
                        {isExpanded && node.children && (
                            <div className="ml-4 border-l border-white/5 mt-0.5">
                                {renderTree(node.children)}
                            </div>
                        )}
                    </div>
                );
            }

            return (
                <button
                    key={node.path}
                    onClick={() => handleFileSelect(node)}
                    className={cn(
                        "w-full flex items-center gap-2 px-2 py-1 rounded transition-colors text-xs text-left mb-0.5",
                        isSelected ? "bg-brand/10 text-brand font-semibold border border-brand/20" : "text-slate-500 hover:bg-white/5 hover:text-slate-300"
                    )}
                >
                    <div className="w-3 h-3" />
                    <FileCode className={cn("w-3.5 h-3.5", isSelected ? "text-brand" : "text-slate-600")} />
                    <span className="truncate">{node.name}</span>
                </button>
            );
        });
    };

    const editorOptions = useMemo(() => ({
        minimap: { enabled: true, scale: 0.75 },
        fontSize: 13,
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        cursorSmoothCaretAnimation: "on" as const,
        smoothScrolling: true,
        padding: { top: 20 },
        renderLineHighlight: "all" as const,
        scrollbar: {
            vertical: "hidden" as const,
            horizontal: "hidden" as const,
            useShadows: false
        }
    }), []);

    return (
        <div className="flex flex-col h-full bg-[#050506] border border-white/5 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in duration-700">
            {/* IDE Header/Toolbar */}
            <div className="h-10 border-b border-white/5 bg-[#0a0a0b] flex items-center justify-between px-4">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Code2 className="w-3.5 h-3.5 text-brand" />
                        <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Sovereign IDE</span>
                    </div>
                    <div className="h-4 w-px bg-white/5" />
                    <div className="flex gap-1">
                        {["File", "Edit", "Selection", "View", "Go", "Run"].map(m => (
                            <button key={m} className="px-2 py-0.5 text-[9px] font-bold text-slate-500 hover:text-slate-200 transition-colors uppercase tracking-widest">{m}</button>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleSave}
                        disabled={!selectedFile}
                        className="flex items-center gap-2 px-3 py-1 rounded bg-brand/10 border border-brand/20 text-brand text-[9px] font-bold hover:bg-brand/20 transition-all uppercase tracking-wider disabled:opacity-30"
                    >
                        <Save className="w-3 h-3" /> Save Binary
                    </button>
                </div>
            </div>

            <div className="flex-1 flex min-h-0">
                {/* File Explorer */}
                <div className="w-56 border-r border-white/5 flex flex-col bg-[#050506] overflow-hidden">
                    <div className="p-3 border-b border-white/5 bg-white/[0.01] flex items-center justify-between">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.15em]">Explorer</span>
                        <div className="flex gap-2">
                            <Plus className="w-3 h-3 text-slate-600 hover:text-brand transition-colors cursor-pointer" onClick={() => setCreating({ type: 'file', parentPath: "" })} />
                            <Folder className="w-3 h-3 text-slate-600 hover:text-brand transition-colors cursor-pointer" onClick={() => setCreating({ type: 'folder', parentPath: "" })} />
                            <RefreshCw className={cn("w-3 h-3 text-slate-600 hover:text-brand transition-colors cursor-pointer", loading && "animate-spin")} onClick={loadFiles} />
                        </div>
                    </div>
                    {creating && creating.parentPath === "" && (
                        <div className="p-2 border-b border-white/5 animate-in slide-in-from-top-1 duration-200">
                            <input
                                autoFocus
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') creating.type === 'file' ? createFile("", newName) : createFolder("", newName);
                                    if (e.key === 'Escape') setCreating(null);
                                }}
                                placeholder={`New ${creating.type}...`}
                                className="w-full bg-brand/5 border border-brand/20 rounded px-2 py-1 text-[10px] text-white focus:outline-none focus:border-brand/50"
                            />
                        </div>
                    )}
                    <div className="flex-1 overflow-y-auto p-1 custom-scrollbar">
                        {loading && files.length === 0 ? (
                            <div className="p-4 space-y-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="h-3 bg-white/5 rounded animate-pulse" />
                                ))}
                            </div>
                        ) : (
                            renderTree(files)
                        )}
                    </div>
                </div>

                {/* Editor Area */}
                <div className="flex-1 flex flex-col min-w-0 bg-[#050506]">
                    {/* Fake Tab Bar */}
                    <div className="h-8 flex bg-[#0a0a0b] border-b border-white/5">
                        {selectedFile ? (
                            <div className="flex items-center gap-2 bg-[#050506] border-r border-white/5 px-4 h-full border-t border-brand/50">
                                <FileCode className="w-3 h-3 text-brand" />
                                <span className="text-[10px] font-bold text-slate-300">{selectedFile.name}</span>
                                <button className="w-3 h-3 flex items-center justify-center hover:bg-white/10 rounded ml-1 transition-colors">
                                    <span className="text-[10px] text-slate-500">×</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center px-4 h-full">
                                <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">No Active Buffer</span>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 relative">
                        <Editor
                            height="100%"
                            language={selectedFile?.language || "markdown"}
                            value={selectedFile?.content || ""}
                            onChange={(value) => setSelectedFile(prev => prev ? { ...prev, content: value || "" } : null)}
                            theme="vs-dark"
                            path={selectedFile?.path}
                            options={{
                                ...editorOptions,
                                fontSize: 13,
                                lineHeight: 20
                            }}
                        />
                        {!selectedFile && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600 space-y-4 bg-[#050506]/80 backdrop-blur-sm">
                                <Code2 className="w-12 h-12 opacity-5" />
                                <div className="text-center">
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Idle Engine</p>
                                    <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mt-1">Awaiting Mesh Synchronization</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Editor Status Bar */}
                    <div className="h-5 bg-brand/5 border-t border-brand/10 flex items-center justify-between px-3">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5">
                                <div className="w-1 h-1 rounded-full bg-brand animate-pulse" />
                                <span className="text-[8px] font-black text-brand uppercase tracking-widest leading-none">Binary Ready</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <GitBranch className="w-2.5 h-2.5 text-slate-500" />
                                <span className="text-[8px] text-slate-500 font-bold uppercase tracking-tighter">main</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-slate-500 font-mono text-[8px] uppercase font-bold tracking-tighter">
                            <span>LF</span>
                            <span>UTF-8</span>
                            <span>{selectedFile?.language || "PLAINTEXT"}</span>
                            <span className="text-brand">L1:C1</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
