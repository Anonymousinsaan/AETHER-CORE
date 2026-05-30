import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Save,
    RefreshCw,
    ChevronRight,
    Search,
    Table as TableIcon,
    Lock,
    LogOut,
    Filter,
    ChevronDown,
    ChevronUp,
    MoreHorizontal,
    Plus,
    Download,
    ArrowUpDown,
    Columns,
    Trash2,
    Edit3,
    History
} from "lucide-react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
  SortingState,
} from "@tanstack/react-table";
import { useVault } from "../../../lib/VaultContext";
import { sovereignBackend } from "../../../lib/sovereignBackend";
import { useSovereignQuery } from "../../../lib/hooks/useSovereignQuery";

interface CellData {
  id: string;
  [key: string]: any;
}

export function TableEditor() {
  const { keys, isLoading: isVaultLoading, isConfigured } = useVault();

  // Mock and derive auth state from vault status
  const isAuthLoaded = true;
  const isSignedIn = isConfigured;
  const user = {
    id: keys.supabaseUrl || "local-node-01",
    primaryEmailAddress: { emailAddress: keys.supabaseUrl || "local@pocketbase" }
  };

  const [globalFilter, setGlobalFilter] = useState("");
  const [tables, setTables] = useState<string[]>([]);
  const [selectedTable, setSelectedTable] = useState<string>("");
  const [data, setData] = useState<CellData[]>([]);
  const [loading, setLoading] = useState(false);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [isColumnEditorOpen, setIsColumnEditorOpen] = useState(false);
  const [newColumnName, setNewColumnName] = useState("");
  const [columnTypes, setColumnTypes] = useState<Record<string, string>>({});

  const isConnected = !!isSignedIn;

  const { data: liveData, isLoading: isTableLoading } = useSovereignQuery(selectedTable);

  const loadTables = async () => {
    if (!isConnected) return;
    setLoading(true);
    const tableList = await sovereignBackend.listTables();
    if (Array.isArray(tableList) && tableList.length > 0) {
      setTables(tableList);
      if (!selectedTable) {
        setSelectedTable(tableList[0]);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isConnected) {
      loadTables();
    }
  }, [isConnected]);

  useEffect(() => {
    if (liveData) {
      setData(liveData);
    }
  }, [liveData]);

  const handleCommit = async () => {
    if (!selectedTable || !isConnected) return;
    setLoading(true);
    try {
      for (const row of data) {
        await sovereignBackend.createRecord(selectedTable, row);
      }
      alert("Protocol committed to local PocketBase.");
    } catch (err: any) {
      alert(`Mesh sync failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAddRow = () => {
    if (!data.length && !tables.length) {
      const initialRow = { id: crypto.randomUUID(), name: "First Entry", created_at: new Date().toISOString() };
      setData([initialRow]);
      return;
    }
    const template = data.length > 0 ? data[0] : { id: "" };
    const newRow = Object.keys(template).reduce((acc, key) => ({ 
      ...acc, 
      [key]: key === 'id' ? crypto.randomUUID() : (key.includes('at') ? new Date().toISOString() : "") 
    }), {});
    setData([newRow as CellData, ...data]);
  };

  const handleAddColumn = () => {
    if (!newColumnName) return;
    const sanitized = newColumnName.toLowerCase().replace(/\s+/g, '_');
    setData(prev => prev.map(row => ({ ...row, [sanitized]: "" })));
    setColumnTypes(prev => ({ ...prev, [sanitized]: "text" }));
    setNewColumnName("");
    setIsColumnEditorOpen(false);
  };

  const columnHelper = createColumnHelper<CellData>();

  const columns = useMemo(() => {
    if (data.length === 0) return [];
    return Object.keys(data[0]).map((key) =>
      columnHelper.accessor(key, {
        header: () => (
          <div className="flex items-center gap-2 group cursor-pointer">
            <span className="uppercase tracking-widest">{key}</span>
            <ArrowUpDown className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ),
        cell: (info) => (
          <input
            className="bg-transparent border-none outline-none w-full text-[11px] font-mono focus:text-sovereign-purple transition-colors"
            value={info.getValue() == null ? "" : String(info.getValue())}
            onChange={(e) => {
              const newValue = e.target.value;
              setData(prev => {
                const next = [...prev];
                next[info.row.index] = { ...next[info.row.index], [key]: newValue };
                return next;
              });
            }}
          />
        ),
      })
    );
  }, [data, columnHelper]);

  const table = useReactTable({
    data,
    columns,
    state: {
      globalFilter,
      sorting,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  if (isVaultLoading || !isAuthLoaded) {
    return (
      <div className="h-full flex items-center justify-center bg-black/40">
        <RefreshCw className="w-8 h-8 text-sovereign-purple animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col overflow-hidden bg-space-black/10">
      <div className="glass-surface border-b border-glass-border p-6 bg-space-black/40 backdrop-blur-xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-sovereign-purple/10 rounded-2xl border border-sovereign-purple/20 shadow-lg shadow-sovereign-purple/5">
              <TableIcon className="w-6 h-6 text-sovereign-purple" />
            </div>
            <div>
              <h2 className="font-mono uppercase tracking-[0.2em] text-sm font-black text-white">Data Intelligence Studio</h2>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Sovereign Mesh Explorer · Secure Node {user?.id?.slice(-4)}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isConnected && (
              <>
                <div className="flex bg-space-black/60 p-1 rounded-xl border border-glass-border mr-2">
                  <select
                    value={selectedTable}
                    onChange={(e) => setSelectedTable(e.target.value)}
                    className="bg-transparent text-xs font-mono px-4 py-2 outline-none appearance-none cursor-pointer hover:text-sovereign-purple transition-colors uppercase tracking-widest text-white"
                  >
                    {tables.map(t => <option key={t} value={t} className="bg-space-black">{t}</option>)}
                  </select>
                  <div className="w-px h-8 bg-glass-border mx-1" />
                  <button
                    onClick={() => setIsColumnEditorOpen(true)}
                    className="p-2 text-sovereign-purple hover:text-sovereign-purple/80 transition-colors"
                    title="Mesh Column Configuration"
                  >
                    <Columns className="w-4 h-4" />
                  </button>
                  <div className="w-px h-8 bg-glass-border mx-1" />
                  <button
                    onClick={handleAddRow}
                    className="p-2 text-sovereign-teal hover:text-sovereign-teal/80 transition-colors"
                    title="Add Protocol Record"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <div className="w-px h-8 bg-glass-border mx-1" />
                  <button
                    onClick={loadTables}
                    className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <RefreshCw className={`w-4 h-4 ${loading || isTableLoading ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCommit}
                  disabled={loading}
                  className="px-6 py-2.5 sovereign-gradient text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3 shadow-xl shadow-sovereign-purple/20 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  Commit Mesh
                </motion.button>

                <button 
                  onClick={() => alert("To sever connection, please clear your keys in the Cryptographic Vault.")}
                  className="p-2.5 glass-surface border border-glass-border rounded-xl hover:border-red-400/50 text-muted-foreground hover:text-red-400 transition-all"
                  title="Sever Connection"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-3 px-4 py-2 bg-space-black/40 rounded-xl border ${isConnected ? 'border-sovereign-teal/30' : 'border-red-500/30'} backdrop-blur-md`}>
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-sovereign-teal animate-pulse shadow-[0_0_10px_rgba(45,212,191,0.5)]' : 'bg-red-500'}`} />
            <span className="text-[10px] font-mono tracking-widest uppercase truncate max-w-[200px] text-white">{isConnected ? `Mesh Linked: ${user?.primaryEmailAddress?.emailAddress}` : 'Connection Severed'}</span>
          </div>

          {isConnected && (
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-sovereign-purple transition-colors" />
              <input
                type="text"
                placeholder="Analyze mesh records..."
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-space-black/40 border border-glass-border rounded-2xl outline-none focus:border-sovereign-purple transition-all text-[11px] font-mono backdrop-blur-md group-hover:bg-space-black/60 shadow-inner text-white"
              />
            </div>
          )}

          <button className="p-3 glass-surface border border-glass-border rounded-2xl hover:border-sovereign-purple/30 transition-all text-muted-foreground whitespace-nowrap flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest">
            <Filter className="w-4 h-4" />
            Refine
          </button>
        </div>
      </div>

      <div className="flex-1 bg-space-black/20 overflow-auto custom-scrollbar relative">
        {isConnected ? (
          data.length > 0 ? (
            <div className="p-6">
              <div className="glass-surface border border-glass-border rounded-3xl overflow-hidden shadow-2xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    {table.getHeaderGroups().map(headerGroup => (
                      <tr key={headerGroup.id} className="bg-space-black/60 border-b border-glass-border">
                        {headerGroup.headers.map(header => (
                          <th
                            key={header.id}
                            onClick={header.column.getToggleSortingHandler()}
                            className="px-6 py-5 text-[10px] font-black text-muted-foreground border-r border-glass-border/30 first:border-l-0"
                          >
                            {flexRender(header.column.columnDef.header, header.getContext())}
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody>
                    {table.getRowModel().rows.map(row => (
                      <tr key={row.id} className="border-b border-glass-border/30 hover:bg-sovereign-purple/5 transition-colors group">
                        {row.getVisibleCells().map(cell => (
                          <td key={cell.id} className="px-6 py-4 border-r border-glass-border/30">
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex items-center justify-between px-2">
                <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                  Displaying {table.getRowModel().rows.length} of {data.length} records
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                    className="px-4 py-2 glass-surface border border-glass-border rounded-xl text-[10px] font-mono uppercase tracking-widest disabled:opacity-30 hover:border-sovereign-purple/30 transition-all"
                  >
                    Prev
                  </button>
                  <button
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                    className="px-4 py-2 glass-surface border border-glass-border rounded-xl text-[10px] font-mono uppercase tracking-widest disabled:opacity-30 hover:border-sovereign-purple/30 transition-all"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center gap-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-2 border-sovereign-purple/30 border-t-sovereign-purple animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Database className="w-8 h-8 text-sovereign-purple opacity-40" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-[12px] font-mono text-foreground font-black uppercase tracking-[0.3em]">Synchronizing Mesh Data</p>
                <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mt-2">Awaiting protocol handshake...</p>
              </div>
            </div>
          )
        ) : (
          <div className="h-full flex items-center justify-center p-8 text-center bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-fixed opacity-60">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md w-full glass-surface p-12 rounded-[2.5rem] border border-glass-border shadow-2xl bg-black/40 backdrop-blur-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sovereign-purple to-transparent opacity-50" />

              <div className="w-24 h-24 mx-auto rounded-[2rem] bg-sovereign-purple/10 flex items-center justify-center border border-sovereign-purple/20 mb-10 cosmic-glow">
                <Lock className="w-10 h-10 text-sovereign-purple" />
              </div>

              <h3 className="text-2xl font-mono mb-4 uppercase tracking-[0.2em] font-black text-white">Mesh Locked</h3>
              <p className="text-[10px] text-muted-foreground mb-12 font-mono leading-relaxed uppercase tracking-[0.2em] opacity-80">
                Verify your sovereign credentials to access the internal mesh architecture.
              </p>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(139, 92, 246, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => alert("Please open the Settings panel and enter your local PocketBase Credentials in the Cryptographic Vault.")}
                className="w-full py-6 sovereign-gradient text-white rounded-2xl font-black uppercase tracking-[0.4em] text-[10px] shadow-2xl flex items-center justify-center gap-4 transition-all"
              >
                <Database className="w-4 h-4" />
                Establish Mesh Link
              </motion.button>
            </motion.div>
          </div>
        )}

        <AnimatePresence>
          {isColumnEditorOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full max-w-md glass-surface p-8 rounded-3xl border border-glass-border shadow-2xl relative bg-space-black/60"
              >
                <div className="flex items-center gap-3 mb-8 text-sovereign-purple">
                  <Columns className="w-6 h-6" />
                  <h3 className="text-sm font-mono uppercase tracking-[0.22em] font-black">Column Synthesis</h3>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Identifier Name</label>
                    <input 
                      autoFocus
                      type="text"
                      value={newColumnName}
                      onChange={(e) => setNewColumnName(e.target.value)}
                      placeholder="e.g. node_latency"
                      className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-sovereign-purple transition-all text-xs font-mono text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2 block font-mono">Data Protocol</label>
                    <div className="grid grid-cols-2 gap-2">
                       {['Text', 'Number', 'Boolean', 'JSON', 'UUID', 'Timestamp'].map(type => (
                         <button 
                           key={type}
                           className="px-3 py-2 bg-white/5 border border-glass-border rounded-lg text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground hover:border-sovereign-purple/40 transition-all text-left"
                         >
                           {type}
                         </button>
                       ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-10">
                  <button 
                    onClick={() => setIsColumnEditorOpen(false)}
                    className="flex-1 py-3 text-[10px] uppercase tracking-widest font-mono text-muted-foreground hover:text-foreground"
                  >
                    Abstain
                  </button>
                  <button 
                    onClick={handleAddColumn}
                    className="flex-1 py-3 bg-sovereign-purple/20 border border-sovereign-purple/40 text-sovereign-purple rounded-xl text-[10px] uppercase tracking-[0.2em] font-black hover:bg-sovereign-purple/30 transition-all font-bold"
                  >
                    Synthesize
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="h-10 glass-surface border-t border-glass-border flex items-center justify-between px-8 text-[9px] font-mono text-muted-foreground bg-space-black/80 backdrop-blur-md">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 font-black"><div className="w-1.5 h-1.5 rounded-full bg-sovereign-teal" /> {data.length} RECORDS SYNCED</span>
          <span className="flex items-center gap-2 font-black"><div className="w-1.5 h-1.5 rounded-full bg-sovereign-purple" /> {tables.length} CHANNELS DISCOVERED</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="hover:text-foreground transition-colors uppercase tracking-widest flex items-center gap-1.5"><Download className="w-3 h-3" /> Export Protocol</button>
          <div className="w-px h-4 bg-glass-border" />
          <span className="uppercase tracking-widest opacity-40">Protocol V5.2.0-Alpha</span>
        </div>
      </div>
    </div>
  );
}