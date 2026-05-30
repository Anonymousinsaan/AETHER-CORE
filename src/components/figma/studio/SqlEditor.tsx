import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Save, Database, AlertCircle, Terminal, Book, Clock, ChevronRight, Copy, Trash2, Search } from "lucide-react";
import { useVault } from "../../../lib/VaultContext";
import { POCKETBASE_URL } from "../../../lib/sovereignBackend";

export function SqlEditor() {
    const { keys } = useVault();
    const [query, setQuery] = useState("/api/collections");
    const [results, setResults] = useState<any[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [isRunning, setIsRunning] = useState(false);
    const [history, setHistory] = useState<string[]>([]);
    const [activeSidebar, setActiveSidebar] = useState<'snippets' | 'history'>('snippets');

    const pbBase = (keys.supabaseUrl?.trim() || POCKETBASE_URL).replace(/\/$/, "");
    const pbToken = keys.supabaseAnonKey || "";

    const snippets = [
        { name: "List Collections",  sql: "GET /api/collections" },
        { name: "List Records",       sql: "GET /api/collections/{name}/records" },
        { name: "Auth — Sign In",     sql: "POST /api/collections/users/auth-with-password" },
        { name: "Health Check",       sql: "GET /api/health" },
    ];

    async function runQuery() {
        setIsRunning(true);
        setError(null);
        setHistory(prev => [query, ...prev].slice(0, 10));
        try {
            // PocketBase does not accept raw SQL.
            // Parse the user query as a REST path and hit it directly.
            const rawPath = query.trim().replace(/^(GET|POST|PUT|PATCH|DELETE)\s+/i, "");
            const token = pbToken ? pbToken : "";
            const res = await fetch(`${pbBase}${rawPath.startsWith("/") ? rawPath : "/" + rawPath}`, {
                headers: token ? { Authorization: token } : {},
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
            const json = await res.json();
            const items = json.items ?? (Array.isArray(json) ? json : [json]);
            setResults(items);
        } catch (err: any) {
            setError(err.message || "Request failed. Use REST paths like: /api/collections");
        } finally {
            setIsRunning(false);
        }
    }

    return (
        <div className="h-full flex flex-col bg-space-black/20 font-mono">
            {/* Toolbar */}
            <div className="h-14 border-b border-glass-border flex items-center justify-between px-6 bg-space-black/40 backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sovereign-purple">
                        <Terminal className="w-4 h-4" />
                        <span className="text-xs uppercase tracking-widest">SQL Laboratory</span>
                    </div>
                    <div className="h-4 w-px bg-glass-border" />
                    <div className="text-[10px] text-muted-foreground flex items-center gap-2">
                        <Database className="w-3 h-3" />
                        {keys.supabaseUrl?.split('//')[1].split('.')[0]}
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={runQuery}
                        disabled={isRunning}
                        className="px-4 py-1.5 glass-surface border border-sovereign-teal/50 text-sovereign-teal rounded-md text-[10px] uppercase tracking-wider flex items-center gap-2 hover:bg-sovereign-teal/10 transition-colors"
                    >
                        {isRunning ? (
                            <div className="w-3 h-3 border-2 border-sovereign-teal border-t-transparent animate-spin" />
                        ) : (
                            <Play className="w-3 h-3" />
                        )}
                        Execute
                    </motion.button>
                    <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                        <Save className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Editor Content with Sidebar */}
            <div className="flex-1 flex min-h-0 overflow-hidden">
                {/* Left Sidebar: Snippets & History */}
                <div className="w-64 border-r border-glass-border flex flex-col bg-space-black/40">
                    <div className="flex border-b border-glass-border">
                        <button
                            onClick={() => setActiveSidebar('snippets')}
                            className={`flex-1 py-3 text-[9px] uppercase tracking-widest flex items-center justify-center gap-2 ${activeSidebar === 'snippets' ? 'text-sovereign-purple bg-sovereign-purple/5' : 'text-muted-foreground'}`}
                        >
                            <Book className="w-3 h-3" />
                            Library
                        </button>
                        <button
                            onClick={() => setActiveSidebar('history')}
                            className={`flex-1 py-3 text-[9px] uppercase tracking-widest flex items-center justify-center gap-2 ${activeSidebar === 'history' ? 'text-sovereign-purple bg-sovereign-purple/5' : 'text-muted-foreground'}`}
                        >
                            <Clock className="w-3 h-3" />
                            Past
                        </button>
                    </div>

                    <div className="flex-1 overflow-auto custom-scrollbar p-3 space-y-2">
                        {activeSidebar === 'snippets' ? (
                            snippets.map(s => (
                                <button
                                    key={s.name}
                                    onClick={() => setQuery(s.sql)}
                                    className="w-full text-left p-3 rounded-xl bg-space-black/30 border border-glass-border hover:border-sovereign-purple/30 group transition-all"
                                >
                                    <div className="text-[10px] font-bold text-foreground mb-1 flex items-center justify-between">
                                        {s.name}
                                        <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="text-[9px] text-muted-foreground truncate font-mono italic">{s.sql}</div>
                                </button>
                            ))
                        ) : (
                            history.length > 0 ? (
                                history.map((h, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setQuery(h)}
                                        className="w-full text-left p-3 rounded-xl bg-space-black/30 border border-glass-border hover:border-sovereign-purple/30 group transition-all"
                                    >
                                        <div className="text-[9px] text-muted-foreground line-clamp-2 font-mono">{h}</div>
                                        <div className="mt-2 text-[8px] text-sovereign-teal uppercase tracking-widest">Protocol Sync #{history.length - i}</div>
                                    </button>
                                ))
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center opacity-20 text-center p-6 mt-10">
                                    <Clock className="w-8 h-8 mb-4 mx-auto" />
                                    <div className="text-[10px] uppercase tracking-widest">No past protocols</div>
                                </div>
                            )
                        )}
                    </div>
                </div>

                <div className="flex-1 flex flex-col min-w-0">
                    <div className="flex-1 p-4 relative group">
                        <textarea
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full h-full bg-transparent text-foreground/90 resize-none outline-none text-sm leading-relaxed custom-scrollbar pl-10"
                            spellCheck={false}
                        />
                        <div className="absolute top-4 left-4 w-4 flex flex-col items-center opacity-20 pointer-events-none text-[10px]">
                            {query.split('\n').map((_, i) => (
                                <div key={i} className="h-[1.4rem]">{i + 1}</div>
                            ))}
                        </div>
                    </div>

                    {/* Results Pane */}
                    <div className="h-1/3 border-t border-glass-border flex flex-col bg-space-black/60">
                        <div className="h-10 border-b border-glass-border flex items-center px-4 justify-between">
                            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Results</span>
                            {results.length > 0 && (
                                <span className="text-[10px] text-sovereign-teal">{results.length} rows returned</span>
                            )}
                        </div>
                        <div className="flex-1 overflow-auto custom-scrollbar p-0">
                            {error ? (
                                <div className="p-6 flex items-start gap-3 text-red-400">
                                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    <div className="text-xs leading-relaxed">{error}</div>
                                </div>
                            ) : results.length > 0 ? (
                                <table className="w-full text-left border-collapse">
                                    <thead className="sticky top-0 bg-space-black/80 backdrop-blur-sm shadow-sm">
                                        <tr>
                                            {Object.keys(results[0]).map((key) => (
                                                <th key={key} className="px-4 py-2 text-[10px] uppercase tracking-tighter text-muted-foreground border-b border-glass-border">{key}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {results.map((row, i) => (
                                            <tr key={i} className="border-b border-glass-border/30 hover:bg-white/5 transition-colors">
                                                {Object.values(row).map((val: any, j) => (
                                                    <td key={j} className="px-4 py-2 text-xs truncate max-w-[200px]">{String(val)}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center opacity-20 gap-4">
                                    <Terminal className="w-12 h-12" />
                                    <p className="text-xs uppercase tracking-[0.2em]">Ready for protocol execution</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


