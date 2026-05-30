import { useState, useEffect, useCallback } from "react";
import {
    Check, RotateCcw, Plus, Minus, FileText, ChevronDown, ChevronRight,
    GitBranch, GitCommit, Loader2, AlertCircle, RefreshCw, FolderOpen
} from "lucide-react";
import {
    gitOpenRepo, gitStatus, gitLog, gitBranches,
    gitStage, gitUnstage, gitCommit,
    GitFileStatus, GitCommit as GitCommitType, GitBranchInfo, GitRepoInfo
} from "../../../lib/gitBackend";

const STATUS_COLORS: Record<string, string> = {
    modified: "text-yellow-400",
    new: "text-sovereign-teal",
    deleted: "text-red-400",
    renamed: "text-blue-400",
    untracked: "text-slate-400",
};

const STATUS_BADGES: Record<string, string> = {
    modified: "M",
    new: "A",
    deleted: "D",
    renamed: "R",
    untracked: "U",
};

export function GitView() {
    const [repoPath, setRepoPath] = useState<string>("");
    const [repoInfo, setRepoInfo] = useState<GitRepoInfo | null>(null);
    const [files, setFiles] = useState<GitFileStatus[]>([]);
    const [commits, setCommits] = useState<GitCommitType[]>([]);
    const [branches, setBranches] = useState<GitBranchInfo[]>([]);
    const [commitMsg, setCommitMsg] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isCommitting, setIsCommitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [status, setStatus] = useState("");
    const [showLog, setShowLog] = useState(false);
    const [pathInput, setPathInput] = useState("");

    const loadRepo = useCallback(async (path: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const [info, fileList, commitList, branchList] = await Promise.all([
                gitOpenRepo(path),
                gitStatus(path),
                gitLog(path, 15),
                gitBranches(path),
            ]);
            setRepoInfo(info);
            setFiles(fileList);
            setCommits(commitList);
            setBranches(branchList);
        } catch (e: any) {
            setError(typeof e === "string" ? e : e?.message ?? "Unknown error");
            setRepoInfo(null);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const refresh = () => { if (repoPath) loadRepo(repoPath); };

    const openRepo = async () => {
        const p = pathInput.trim();
        if (!p) return;
        setRepoPath(p);
        await loadRepo(p);
    };

    const stage = async (f: GitFileStatus) => {
        try { await gitStage(repoPath, f.path); refresh(); }
        catch (e: any) { setStatus(typeof e === "string" ? e : "Stage failed"); }
    };

    const unstage = async (f: GitFileStatus) => {
        try { await gitUnstage(repoPath, f.path); refresh(); }
        catch (e: any) { setStatus(typeof e === "string" ? e : "Unstage failed"); }
    };

    const stageAll = async () => {
        const unstaged = files.filter(f => !f.staged);
        for (const f of unstaged) {
            try { await gitStage(repoPath, f.path); } catch { }
        }
        refresh();
    };

    const commit = async () => {
        if (!commitMsg.trim()) { setStatus("Enter a commit message first."); return; }
        setIsCommitting(true);
        try {
            const result = await gitCommit(repoPath, commitMsg);
            setStatus(result);
            setCommitMsg("");
            refresh();
        } catch (e: any) {
            setStatus(typeof e === "string" ? e : "Commit failed");
        } finally {
            setIsCommitting(false);
        }
    };

    const staged = files.filter(f => f.staged);
    const unstaged = files.filter(f => !f.staged);
    const currentBranch = branches.find(b => b.is_current)?.name ?? repoInfo?.current_branch ?? "";

    // ── Repo picker (no open-yet state)
    if (!repoInfo && !isLoading) {
        return (
            <div className="flex flex-col h-full bg-space-black items-center justify-center gap-4 p-6">
                {error && (
                    <div className="flex items-center gap-2 text-red-400 text-xs bg-red-400/10 border border-red-400/20 rounded p-3 w-full">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{error}</span>
                    </div>
                )}
                <FolderOpen className="w-8 h-8 text-sovereign-purple/60" />
                <p className="text-xs text-muted-foreground text-center">Enter the path to a local git repository</p>
                <div className="w-full space-y-2">
                    <input
                        value={pathInput}
                        onChange={e => setPathInput(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && openRepo()}
                        placeholder="C:\Users\...\my-project"
                        className="w-full bg-space-black border border-glass-border rounded p-2 text-xs font-mono outline-none focus:border-sovereign-purple transition-all"
                    />
                    <button
                        onClick={openRepo}
                        className="w-full bg-sovereign-purple hover:bg-sovereign-purple-bright text-white text-xs font-bold py-2 rounded transition-colors"
                    >
                        Open Repository
                    </button>
                </div>
            </div>
        );
    }

    // ── Loading
    if (isLoading) {
        return (
            <div className="flex h-full items-center justify-center">
                <Loader2 className="w-5 h-5 animate-spin text-sovereign-purple" />
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-space-black text-xs">

            {/* ── Branch header */}
            <div className="px-4 py-2 border-b border-glass-border bg-space-black/60 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-sovereign-teal font-mono">
                    <GitBranch className="w-3.5 h-3.5" />
                    <span className="font-bold">{currentBranch}</span>
                </div>
                <button onClick={refresh} className="text-muted-foreground hover:text-foreground transition-colors">
                    <RefreshCw className="w-3.5 h-3.5" />
                </button>
            </div>

            {/* ── Status banner */}
            {status && (
                <div className="px-4 py-1.5 bg-sovereign-purple/10 border-b border-sovereign-purple/20 text-sovereign-purple font-mono">
                    {status}
                </div>
            )}

            {/* ── Commit box */}
            <div className="p-3 border-b border-glass-border">
                <div className="relative">
                    <textarea
                        value={commitMsg}
                        onChange={e => setCommitMsg(e.target.value)}
                        onKeyDown={e => { if (e.ctrlKey && e.key === "Enter") commit(); }}
                        placeholder={`Message (Ctrl+Enter to commit on '${currentBranch}')`}
                        className="w-full bg-space-black border border-glass-border p-2 text-xs outline-none focus:border-sovereign-purple transition-all h-16 resize-none font-mono"
                    />
                    <button
                        onClick={commit}
                        disabled={isCommitting || staged.length === 0}
                        className="absolute bottom-2 right-2 bg-sovereign-purple text-white p-1 rounded hover:bg-sovereign-purple-bright transition-colors shadow disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {isCommitting
                            ? <Loader2 className="w-4 h-4 animate-spin" />
                            : <Check className="w-4 h-4" />}
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar">

                {/* ── Staged files */}
                <SectionHeader
                    label={`Staged Changes`}
                    count={staged.length}
                    actions={
                        staged.length > 0 ? (
                            <button title="Unstage all" onClick={() => staged.forEach(unstage)}>
                                <Minus className="w-3.5 h-3.5 hover:text-foreground cursor-pointer" />
                            </button>
                        ) : null
                    }
                />
                {staged.map(f => (
                    <FileRow key={`s-${f.path}`} f={f} onAction={unstage} actionIcon={
                        <Minus className="w-3 h-3" />
                    } actionTitle="Unstage" />
                ))}

                {/* ── Unstaged files */}
                <SectionHeader
                    label="Changes"
                    count={unstaged.length}
                    actions={
                        unstaged.length > 0 ? (
                            <button title="Stage all" onClick={stageAll}>
                                <Plus className="w-3.5 h-3.5 hover:text-foreground cursor-pointer" />
                            </button>
                        ) : null
                    }
                />
                {unstaged.length === 0 && staged.length === 0 && (
                    <p className="px-4 py-3 text-muted-foreground/40 font-mono">No changes detected.</p>
                )}
                {unstaged.map(f => (
                    <FileRow key={`u-${f.path}`} f={f} onAction={stage} actionIcon={
                        <Plus className="w-3 h-3" />
                    } actionTitle="Stage" />
                ))}

                {/* ── Commit log */}
                <button
                    onClick={() => setShowLog(v => !v)}
                    className="w-full px-4 py-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground hover:bg-white/5 transition-colors border-t border-glass-border mt-2"
                >
                    {showLog ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                    <GitCommit className="w-3 h-3 mr-1" />
                    Commit History ({commits.length})
                </button>

                {showLog && commits.map(c => (
                    <div key={c.hash} className="px-4 py-2 hover:bg-white/5 transition-colors border-b border-glass-border/30">
                        <div className="flex items-center gap-2">
                            <span className="font-mono text-sovereign-teal/80 text-[10px] flex-shrink-0">{c.short_hash}</span>
                            <span className="text-muted-foreground truncate">{c.message}</span>
                        </div>
                        <div className="text-muted-foreground/40 mt-0.5 text-[10px]">
                            {c.author} · {c.time}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ── Sub-components

function SectionHeader({ label, count, actions }: { label: string; count: number; actions?: React.ReactNode }) {
    return (
        <div className="px-4 py-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-muted-foreground hover:bg-white/5 transition-colors group cursor-default">
            <div className="flex items-center gap-1">
                <ChevronDown className="w-3.5 h-3.5" />
                <span>{label}</span>
                {count > 0 && <span className="ml-1 text-sovereign-purple">{count}</span>}
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100">
                {actions}
            </div>
        </div>
    );
}

function FileRow({ f, onAction, actionIcon, actionTitle }: {
    f: GitFileStatus;
    onAction: (f: GitFileStatus) => void;
    actionIcon: React.ReactNode;
    actionTitle: string;
}) {
    const color = STATUS_COLORS[f.status] ?? "text-slate-400";
    const badge = STATUS_BADGES[f.status] ?? "?";
    const filename = f.path.split(/[/\\]/).pop() ?? f.path;

    return (
        <div className="px-4 py-1.5 hover:bg-white/5 flex items-center justify-between group transition-colors cursor-default">
            <div className="flex items-center gap-2.5 overflow-hidden min-w-0">
                <FileText className="w-3.5 h-3.5 text-sovereign-teal/60 flex-shrink-0" />
                <span className="text-xs font-mono truncate text-muted-foreground group-hover:text-foreground" title={f.path}>
                    {filename}
                </span>
                <span className="text-[9px] text-muted-foreground/30 truncate hidden lg:block flex-shrink-0">{f.path}</span>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-[10px] font-bold font-mono ${color}`}>{badge}</span>
                <button
                    onClick={() => onAction(f)}
                    title={actionTitle}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground transition-all p-0.5 rounded"
                >
                    {actionIcon}
                </button>
            </div>
        </div>
    );
}
