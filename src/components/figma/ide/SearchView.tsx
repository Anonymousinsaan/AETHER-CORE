import { useState } from "react";
import { Search, ListFilter, RotateCcw, ChevronRight, File } from "lucide-react";

export function SearchView() {
    const [query, setQuery] = useState("");

    const recentSearches = [
        { file: "VaultContext.tsx", match: "const SYSTEM_KEYS = {", line: 20 },
        { file: "IDERoom.tsx", match: "export function IDERoom()", line: 13 },
    ];

    return (
        <div className="flex flex-col h-full bg-space-black">
            <div className="p-4 space-y-3 border-b border-glass-border">
                <div className="relative group">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search"
                        className="w-full bg-space-black border border-glass-border px-8 py-1.5 text-xs outline-none focus:border-sovereign-purple transition-all"
                    />
                    <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-muted-foreground" />
                    <div className="absolute right-2 top-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ListFilter className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground cursor-pointer" />
                        <RotateCcw className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground cursor-pointer" />
                    </div>
                </div>

                <div className="flex flex-col gap-1.5">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">files to include</div>
                    <input type="text" placeholder="e.g. *.ts, src/**" className="w-full bg-space-black border border-glass-border px-2 py-1 text-xs outline-none focus:border-glass-border-hover transition-all" />
                </div>
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar">
                {query ? (
                    <div className="p-4 text-center opacity-30 mt-10">
                        <Search className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-[10px] uppercase tracking-widest font-mono">No results for "{query}"</p>
                    </div>
                ) : (
                    <div className="py-2">
                        <div className="px-4 py-2 text-[10px] uppercase tracking-widest text-muted-foreground/60 font-bold">Recent History</div>
                        {recentSearches.map((s, i) => (
                            <button key={i} className="w-full text-left px-4 py-2 hover:bg-white/5 flex flex-col gap-0.5 group transition-colors">
                                <div className="flex items-center gap-2">
                                    <ChevronRight className="w-3 h-3 text-muted-foreground" />
                                    <File className="w-3 h-3 text-sovereign-purple" />
                                    <span className="text-[11px] font-mono">{s.file}</span>
                                </div>
                                <div className="pl-8 text-[10px] text-muted-foreground font-mono truncate opacity-60 group-hover:opacity-100">
                                    {s.line}: {s.match}
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
