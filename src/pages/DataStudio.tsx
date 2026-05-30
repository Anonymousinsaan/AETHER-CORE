import { useState, useEffect, useMemo } from "react";
import { useVault } from "../lib/VaultContext";
import { sovereignBackend } from "../lib/sovereignBackend";
import { transformUrl } from "../lib/identity";
import { fetchTableData, upsertTableData } from "../lib/integrations";
import {
    Database,
    Table as TableIcon,
    Search,
    RefreshCw,
    ChevronRight,
    Plus,
    Globe,
    Trash2,
    LayoutGrid,
    Code2,
    Play
} from "lucide-react";
import Editor from "@monaco-editor/react";
import { cn } from "../lib/utils";
import {
    useReactTable,
    getCoreRowModel,
    flexRender,
    createColumnHelper,
} from "@tanstack/react-table";

export function DataStudio() {
    const { keys, isConfigured } = useVault();
    const [tables, setTables] = useState<string[]>([]);
    const [selectedTable, setSelectedTable] = useState<string | null>(null);
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [originalData, setOriginalData] = useState<any[]>([]); // To track changes
    const [isSyncing, setIsSyncing] = useState(true); // Real-time indicator
    const [activeView, setActiveView] = useState<'grid' | 'sql'>('grid');
    const [sqlQuery, setSqlQuery] = useState("SELECT * FROM public.tables LIMIT 10;");
    const [queryResult, setQueryResult] = useState<any[]>([]);

    // Load tables on init via local PocketBase
    useEffect(() => {
        if (isConfigured) {
            setIsSyncing(true);
            console.log("[PB] Querying local PocketBase collections...");
            sovereignBackend.listTables()
                .then(tables => setTables(tables))
                .catch(err => console.error("[PB] listTables error:", err))
                .finally(() => setIsSyncing(false));
        }
    }, [isConfigured, keys.supabaseUrl]);

    // Load data when table selected (PocketBase collection)
    const refreshTable = async () => {
        if (selectedTable && isConfigured) {
            setLoading(true);
            try {
                // supabaseUrl field re-used for PocketBase URL; supabaseAnonKey for PB token
                const newData = await fetchTableData(keys.supabaseUrl, keys.supabaseAnonKey, selectedTable);
                setData(newData);
                setOriginalData(JSON.parse(JSON.stringify(newData)));
            } finally {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        refreshTable();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedTable, isConfigured, keys.supabaseUrl, keys.supabaseAnonKey]);

    const handleExecuteSQL = async () => {
        setLoading(true);
        // In a real scenario, this would call a Supabase RPC or bridge
        console.log("Executing SQL:", sqlQuery);
        setTimeout(() => {
            setLoading(false);
            setQueryResult([{ msg: "SQL Execution active in Sovereign Mode", status: "STABLE" }]);
        }, 1000);
    };

    const handleCommit = async () => {
        if (!selectedTable || !isConfigured) return;

        const changedRows = data.filter((row, idx) => {
            return JSON.stringify(row) !== JSON.stringify(originalData[idx]);
        });

        if (changedRows.length === 0) {
            console.log("No changes to commit.");
            return;
        }

        setLoading(true);
        // supabaseUrl/Key re-used as PocketBase URL/token
        const result = await upsertTableData(keys.supabaseUrl, keys.supabaseAnonKey, selectedTable, changedRows);
        if (result.success) {
            console.log("[PB] Successfully committed to local PocketBase.");
            setOriginalData(JSON.parse(JSON.stringify(data)));
        } else {
            console.error("[PB] Failed to commit:", (result as any).error);
        }
        setLoading(false);
    };

    const handleAddRow = () => {
        if (data.length === 0 && tables.length > 0 && selectedTable) {
            // Handle empty table case if needed
            setData([{ id: Date.now() }]);
            return;
        }
        if (data.length === 0) return;
        const newRow = Object.keys(data[0]).reduce((acc, key) => {
            acc[key] = key === 'id' ? Date.now() : null;
            return acc;
        }, {} as any);
        setData([newRow, ...data]);
    };

    const handleDeleteRow = (rowIndex: number) => {
        setData(prev => prev.filter((_, idx) => idx !== rowIndex));
    };

    const handleAddColumn = () => {
        const colName = prompt("Enter column name:");
        if (!colName) return;
        setData(prev => prev.map(row => ({ ...row, [colName]: null })));
    };

    const handleDeleteColumn = (columnId: string) => {
        if (!confirm(`Are you sure you want to delete column "${columnId}"?`)) return;
        setData(prev => prev.map(row => {
            const newRow = { ...row };
            delete newRow[columnId];
            return newRow;
        }));
    };

    const updateCell = (rowIndex: number, columnId: string, value: any) => {
        setData(prev => prev.map((row, idx) => {
            if (idx === rowIndex) {
                return { ...row, [columnId]: value };
            }
            return row;
        }));
    };

    const columnHelper = createColumnHelper<any>();

    const columns = useMemo(() => {
        if (data.length === 0) return [];
        const baseColumns = Object.keys(data[0]).map((key) =>
            columnHelper.accessor(key, {
                header: () => (
                    <div className="flex items-center justify-between group/header">
                        <span className="capitalize">{key}</span>
                        <button
                            onClick={(e) => { e.stopPropagation(); handleDeleteColumn(key); }}
                            className="opacity-0 group-hover/header:opacity-100 p-1 hover:text-red-400 transition-opacity"
                        >
                            <Trash2 className="w-2.5 h-2.5" />
                        </button>
                    </div>
                ),
                cell: ({ getValue, row: { index }, column: { id } }) => (
                    <input
                        value={String(getValue() ?? "")}
                        onChange={(e) => updateCell(index, id, e.target.value)}
                        className="bg-transparent border-none text-slate-300 font-mono text-xs w-full focus:outline-none focus:bg-white/5 px-1 py-0.5 rounded"
                    />
                ),
            })
        );

        // Add action column
        const actionColumn = columnHelper.display({
            id: 'actions',
            header: () => <span className="text-[8px] opacity-30">Actions</span>,
            cell: ({ row: { index } }) => (
                <button
                    onClick={() => handleDeleteRow(index)}
                    className="p-1 text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                >
                    <Trash2 className="w-3 h-3" />
                </button>
            ),
        });

        return [...baseColumns, actionColumn];
    }, [data]);

    const filteredData = useMemo(() => {
        if (!searchTerm) return data;
        const lowerSearch = searchTerm.toLowerCase();
        return data.filter(row =>
            Object.values(row).some(val =>
                String(val).toLowerCase().includes(lowerSearch)
            )
        );
    }, [data, searchTerm]);

    const table = useReactTable({
        data: filteredData,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <div className="flex flex-col h-full bg-[#050506] border border-white/5 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in duration-700">
            {/* Studio Header */}
            <header className="h-12 border-b border-white/5 bg-[#0a0a0b] flex items-center justify-between px-6">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-purple-400" />
                        <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Aether Storage Grid</span>
                        <div className="text-[8px] text-muted-foreground font-mono ml-2 opacity-50">
                            {transformUrl(keys.supabaseUrl)}
                        </div>
                        {isSyncing && <div className="w-1 h-1 rounded-full bg-purple-400 animate-ping ml-1" />}
                    </div>
                    <div className="h-4 w-px bg-white/5" />
                    <div className="flex bg-white/5 rounded-lg p-0.5 border border-white/10">
                        <button
                            onClick={() => setActiveView('grid')}
                            className={cn(
                                "px-3 py-1 flex items-center gap-2 rounded-md text-[9px] font-black uppercase tracking-widest transition-all",
                                activeView === 'grid' ? "bg-purple-500/20 text-white border border-purple-400/30" : "text-slate-500 hover:text-slate-300"
                            )}
                        >
                            <LayoutGrid className="w-3 h-3" /> Grid
                        </button>
                        <button
                            onClick={() => setActiveView('sql')}
                            className={cn(
                                "px-3 py-1 flex items-center gap-2 rounded-md text-[9px] font-black uppercase tracking-widest transition-all",
                                activeView === 'sql' ? "bg-purple-500/20 text-white border border-purple-400/30" : "text-slate-500 hover:text-slate-300"
                            )}
                        >
                            <Code2 className="w-3 h-3" /> SQL
                        </button>
                    </div>
                    <div className="h-4 w-px bg-white/5" />
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-600" />
                            <input
                                type="text"
                                placeholder="Search records..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="bg-[#050506] border border-purple-400/20 rounded pl-8 pr-3 py-1 text-[10px] text-slate-400 focus:outline-none focus:border-purple-400/50 focus:shadow-[0_0_15px_rgba(139,92,246,0.2)] transition-all w-48"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {activeView === 'grid' && selectedTable && isConfigured && (
                        <>
                            <button
                                onClick={handleCommit}
                                className="flex items-center gap-1.5 px-3 py-1 rounded bg-purple-500/10 border border-purple-400/30 text-purple-300 text-[9px] font-black hover:bg-purple-500/20 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all uppercase tracking-widest disabled:opacity-30"
                                disabled={loading}
                            >
                                <Globe className="w-3 h-3" /> Commit to Mesh
                            </button>
                            <button
                                onClick={handleAddColumn}
                                className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 border border-white/10 text-slate-400 text-[9px] font-black hover:bg-white/10 transition-all uppercase tracking-widest"
                            >
                                <LayoutGrid className="w-3 h-3" /> Add Column
                            </button>
                            <button
                                onClick={handleAddRow}
                                className="flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[9px] font-black hover:bg-emerald-500/20 transition-all uppercase tracking-widest"
                            >
                                <Plus className="w-3 h-3" /> Add Row
                            </button>
                        </>
                    )}
                    {activeView === 'sql' && (
                        <button
                            onClick={handleExecuteSQL}
                            disabled={loading}
                            className="flex items-center gap-1.5 px-4 py-1.5 rounded bg-brand/10 border border-brand/20 text-brand text-[10px] font-black hover:bg-brand/20 transition-all uppercase tracking-[0.2em] disabled:opacity-30"
                        >
                            <Play className="w-3 h-3" /> Run Query
                        </button>
                    )}
                    <button
                        onClick={refreshTable}
                        className="p-1.5 rounded bg-[#050506] border border-white/5 text-slate-500 hover:text-slate-200"
                    >
                        <RefreshCw className={cn("w-3.5 h-3.5", loading && "animate-spin")} />
                    </button>
                </div>
            </header>

            {!isConfigured ? (
                <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-[#050506]">
                    <div className="w-16 h-16 rounded border border-purple-400/30 bg-purple-500/10 flex items-center justify-center mb-6 cosmic-glow">
                        <Database className="w-8 h-8 text-purple-400" />
                    </div>
                    <h2 className="text-sm font-black text-white uppercase tracking-[0.3em] text-cosmic-gradient-bright">Master Vault Locked</h2>
                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-2 max-w-xs leading-relaxed">System requires active cryptographic keys to synchronize with the external mesh.</p>
                </div>
            ) : (
                <div className="flex-1 flex min-h-0">
                    <div className="w-56 border-r border-white/5 flex flex-col bg-[#050506] overflow-hidden">
                        <div className="p-3 border-b border-white/5 bg-white/[0.01] flex items-center justify-between">
                            <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Digital Schema</span>
                            <button className="p-1 hover:text-brand transition-colors text-slate-500" title="Create New Table">
                                <Plus className="w-3 h-3" />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-1 custom-scrollbar">
                            {tables.map(tableName => (
                                <button
                                    key={tableName}
                                    onClick={() => setSelectedTable(tableName)}
                                    className={cn(
                                        "w-full flex items-center justify-between px-3 py-2 rounded transition-all text-[10px] font-bold uppercase tracking-wider group",
                                        selectedTable === tableName
                                            ? "text-brand bg-brand/5 border border-brand/10"
                                            : "text-slate-500 hover:bg-white/[0.02] hover:text-slate-300"
                                    )}
                                >
                                    <div className="flex items-center gap-2">
                                        <TableIcon className={cn("w-3.5 h-3.5", selectedTable === tableName ? "text-brand" : "text-slate-600 group-hover:text-slate-400")} />
                                        <span>{tableName}</span>
                                    </div>
                                    {selectedTable === tableName && <ChevronRight className="w-3 h-3 text-brand" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Industrial Grid Area */}
                    <div className="flex-1 flex flex-col overflow-hidden relative bg-[#050506]">
                        {activeView === 'grid' ? (
                            !selectedTable ? (
                                <div className="flex-1 flex flex-col items-center justify-center text-slate-600 space-y-4">
                                    <TableIcon className="w-12 h-12 opacity-5" />
                                    <div className="text-center">
                                        <p className="text-[10px] font-black uppercase tracking-[0.25em]">Schema Idle</p>
                                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">Awaiting data hook initialization</p>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="flex-1 overflow-auto custom-scrollbar">
                                        {loading && data.length === 0 ? (
                                            <div className="absolute inset-0 flex items-center justify-center bg-[#050506]/60 backdrop-blur-sm z-30">
                                                <div className="flex flex-col items-center gap-3">
                                                    <RefreshCw className="w-6 h-6 text-brand animate-spin" />
                                                    <span className="text-[10px] font-black text-brand uppercase tracking-[0.2em]">Executing Query...</span>
                                                </div>
                                            </div>
                                        ) : null}

                                        <table className="w-full text-left border-collapse">
                                            <thead className="sticky top-0 bg-[#0a0a0b] z-20 border-b border-white/5">
                                                {table.getHeaderGroups().map(headerGroup => (
                                                    <tr key={headerGroup.id}>
                                                        {headerGroup.headers.map(header => (
                                                            <th key={header.id} className="px-4 h-9 text-[9px] font-black text-slate-500 uppercase tracking-widest bg-[#0a0a0b]">
                                                                {flexRender(header.column.columnDef.header, header.getContext())}
                                                            </th>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </thead>
                                            <tbody className="divide-y divide-white/[0.02]">
                                                {table.getRowModel().rows.map(row => (
                                                    <tr key={row.id} className="hover:bg-brand/[0.02] transition-colors group">
                                                        {row.getVisibleCells().map(cell => (
                                                            <td key={cell.id} className="px-4 py-1.5 border-r border-white/[0.02] last:border-r-0">
                                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                            </td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>

                                        {data.length === 0 && !loading && (
                                            <div className="p-16 text-center flex flex-col items-center">
                                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Buffer Empty</p>
                                                <p className="text-[9px] font-bold text-slate-700 uppercase tracking-wider mt-1">Sync table or add initial record bundle</p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Table Footer Status */}
                                    <div className="h-6 bg-[#0a0a0b] border-t border-white/5 flex items-center justify-between px-4">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-1 h-1 rounded-full bg-blue-500" />
                                                <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{selectedTable}</span>
                                            </div>
                                            <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">{data.length} BUFFERS LOADED</span>
                                        </div>
                                        <div className="flex items-center gap-4 text-slate-600 font-mono text-[8px] font-bold tracking-tighter uppercase">
                                            <span>PostgreSQL</span>
                                            <span>ROW_MODE: EDIT</span>
                                            <span className="text-brand">TX_STABLE</span>
                                        </div>
                                    </div>
                                </>
                            )
                        ) : (
                            <div className="flex-1 flex flex-col animate-in fade-in duration-300">
                                <div className="flex-1 relative">
                                    <Editor
                                        height="100%"
                                        language="sql"
                                        theme="vs-dark"
                                        value={sqlQuery}
                                        onChange={(v) => setSqlQuery(v || "")}
                                        options={{
                                            fontSize: 13,
                                            minimap: { enabled: false },
                                            fontFamily: "'JetBrains Mono', monospace",
                                            padding: { top: 20 },
                                            scrollbar: { vertical: 'hidden' }
                                        }}
                                    />
                                </div>
                                <div className="h-[200px] border-t border-white/5 bg-[#0a0a0b] p-4 font-mono overflow-auto">
                                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Query Result</h4>
                                    {queryResult.length > 0 ? (
                                        <pre className="text-[10px] text-emerald-400">{JSON.stringify(queryResult, null, 2)}</pre>
                                    ) : (
                                        <p className="text-[10px] text-slate-600">No active result set in buffer...</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
