import { useState, useCallback } from "react";
import { motion } from "motion/react";
import { Database, Plus, Save, Trash2, RefreshCw, Filter, Search } from "lucide-react";
import * as Window from "react-window";

interface CellData {
  id: string;
  [key: string]: string | number;
}

interface Column {
  key: string;
  name: string;
  type: "text" | "number" | "boolean";
}

export function DataStudio() {
  const [connectionString, setConnectionString] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock columns and data
  const columns: Column[] = [
    { key: "id", name: "ID", type: "text" },
    { key: "name", name: "Name", type: "text" },
    { key: "email", name: "Email", type: "text" },
    { key: "status", name: "Status", type: "text" },
    { key: "created_at", name: "Created", type: "text" },
  ];

  const [data, setData] = useState<CellData[]>(
    Array.from({ length: 100 }, (_, i) => ({
      id: `${i + 1}`,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      status: i % 3 === 0 ? "active" : "pending",
      created_at: new Date(Date.now() - Math.random() * 10000000000).toISOString().split('T')[0],
    }))
  );

  const handleCellEdit = useCallback((rowIndex: number, colKey: string, value: string) => {
    setData((prevData) => {
      const newData = [...prevData];
      newData[rowIndex] = { ...newData[rowIndex], [colKey]: value };
      return newData;
    });
  }, []);

  const Cell = ({ columnIndex, rowIndex, style }: any) => {
    const isHeader = rowIndex === 0;
    const dataIndex = rowIndex - 1;
    const column = columns[columnIndex];
    const cellData = isHeader ? column.name : data[dataIndex]?.[column.key];
    const isSelected = selectedCell?.row === rowIndex && selectedCell?.col === columnIndex;

    return (
      <div
        style={style}
        onClick={() => !isHeader && setSelectedCell({ row: rowIndex, col: columnIndex })}
        className={`
          border-r border-b border-glass-border p-2 flex items-center
          font-mono text-xs
          ${isHeader 
            ? "bg-space-gray font-medium text-sovereign-purple uppercase tracking-wider sticky top-0 z-10" 
            : "hover:bg-space-gray/30 cursor-pointer"
          }
          ${isSelected ? "bg-sovereign-purple/20 border-sovereign-purple" : ""}
        `}
      >
        {isHeader ? (
          cellData
        ) : (
          <input
            type="text"
            value={cellData?.toString() || ""}
            onChange={(e) => handleCellEdit(dataIndex, column.key, e.target.value)}
            className="w-full bg-transparent outline-none"
            onClick={(e) => e.stopPropagation()}
          />
        )}
      </div>
    );
  };

  const handleConnect = () => {
    // Mock connection
    setIsConnected(true);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="glass-surface border-b border-glass-border p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-sovereign-purple/20 rounded-lg">
              <Database className="w-5 h-5 text-sovereign-purple" />
            </div>
            <div>
              <h2 className="font-mono uppercase tracking-wider">DATA STUDIO</h2>
              <p className="text-xs text-muted-foreground">Visual Backend Management</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-space-gray rounded-lg border border-glass-border hover:border-glass-border-hover transition-colors text-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Row
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-sovereign-purple/20 rounded-lg border border-sovereign-purple text-sm flex items-center gap-2 text-sovereign-purple"
            >
              <Save className="w-4 h-4" />
              Commit Changes
            </motion.button>
          </div>
        </div>

        {/* Connection Bar */}
        {!isConnected ? (
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="postgresql://user:pass@host:5432/db or Supabase URL"
              value={connectionString}
              onChange={(e) => setConnectionString(e.target.value)}
              className="flex-1 px-4 py-2 bg-space-gray border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-colors font-mono text-sm"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleConnect}
              className="px-6 py-2 sovereign-gradient rounded-lg text-sm font-medium"
            >
              Connect
            </motion.button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-sovereign-teal/20 rounded-lg border border-sovereign-teal/30">
              <div className="w-2 h-2 rounded-full bg-sovereign-teal animate-pulse" />
              <span className="text-xs font-mono">Connected</span>
            </div>

            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search records..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-1.5 bg-space-gray border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-colors text-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-space-gray rounded-lg transition-colors" title="Refresh">
                <RefreshCw className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-space-gray rounded-lg transition-colors" title="Filter">
                <Filter className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-space-gray rounded-lg transition-colors text-destructive" title="Delete">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Data Grid */}
      {isConnected ? (
        <div className="flex-1 bg-space-black/50">
          <Window.FixedSizeGrid
            columnCount={columns.length}
            columnWidth={200}
            height={window.innerHeight - 200}
            rowCount={data.length + 1} // +1 for header
            rowHeight={40}
            width={window.innerWidth - 80}
            className="scrollbar-thin"
          >
            {Cell}
          </Window.FixedSizeGrid>

          {/* Status Bar */}
          <div className="absolute bottom-10 left-20 right-0 h-8 glass-surface border-t border-glass-border flex items-center px-4 text-xs font-mono text-muted-foreground">
            <span>{data.length} rows</span>
            <span className="mx-2">·</span>
            <span>{columns.length} columns</span>
            <span className="mx-2">·</span>
            <span className="text-sovereign-teal">Autosave enabled</span>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-xl bg-space-gray/50 flex items-center justify-center">
              <Database className="w-8 h-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-mono mb-2">No Connection</h3>
              <p className="text-sm text-muted-foreground">
                Connect to your Supabase or PostgreSQL instance to begin
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}