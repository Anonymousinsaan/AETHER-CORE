import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Code, Play, Save, FolderTree, MessageSquare, Sparkles, FileCode, Terminal } from "lucide-react";
import Editor from "@monaco-editor/react";
import { CodeMapVisualization } from "./CodeMapVisualization";

const mockFileTree = [
  { name: "src", type: "folder", children: [
    { name: "main.rs", type: "file" },
    { name: "auth.rs", type: "file" },
    { name: "db.rs", type: "file" },
  ]},
  { name: "Cargo.toml", type: "file" },
  { name: "README.md", type: "file" },
];

const mockCode = `// AETHER-SOVEREIGN Core Binary
use tauri::Manager;

#[tauri::command]
fn sovereign_sync(data: String) -> Result<String, String> {
    // Reed-Solomon mesh synchronization
    println!("Syncing: {}", data);
    Ok("Mesh synchronized".to_string())
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![sovereign_sync])
        .run(tauri::generate_context!())
        .expect("Error running AETHER-SOVEREIGN");
}`;

interface AIMessage {
  role: "user" | "assistant";
  content: string;
}

export function IDERoom() {
  const [activeFile, setActiveFile] = useState("src/main.rs");
  const [code, setCode] = useState(mockCode);
  const [aiMessages, setAiMessages] = useState<AIMessage[]>([
    { role: "assistant", content: "I'm Vesper, your AI pair programmer. I have read/write access to your local filesystem. How can I help?" },
  ]);
  const [aiInput, setAiInput] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);
  const editorRef = useRef<any>(null);

  const handleEditorMount = (editor: any) => {
    editorRef.current = editor;
  };

  const handleAISubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    setAiMessages([
      ...aiMessages,
      { role: "user", content: aiInput },
      { role: "assistant", content: `I'll help you ${aiInput}. Analyzing code structure...` },
    ]);
    setAiInput("");
  };

  const handleBuild = () => {
    setIsBuilding(true);
    setTimeout(() => {
      setIsBuilding(false);
      // This would trigger a Pulse Feed notification in production
    }, 2000);
  };

  const renderFileTree = (items: any[], depth = 0) => {
    return items.map((item, index) => (
      <div key={index} style={{ paddingLeft: `${depth * 12}px` }}>
        <button
          onClick={() => item.type === "file" && setActiveFile(item.name)}
          className={`
            w-full text-left px-2 py-1.5 rounded text-xs font-mono flex items-center gap-2
            transition-colors
            ${activeFile === item.name 
              ? "bg-sovereign-purple/20 text-sovereign-purple" 
              : "hover:bg-space-gray/30 text-foreground/70"
            }
          `}
        >
          {item.type === "folder" ? (
            <FolderTree className="w-3 h-3" />
          ) : (
            <FileCode className="w-3 h-3" />
          )}
          {item.name}
        </button>
        {item.children && renderFileTree(item.children, depth + 1)}
      </div>
    ));
  };

  return (
    <div className="h-full flex overflow-hidden relative">
      {/* File Explorer */}
      <div className="w-64 glass-surface border-r border-glass-border flex flex-col">
        <div className="p-4 border-b border-glass-border">
          <div className="flex items-center gap-2">
            <FolderTree className="w-4 h-4 text-sovereign-purple" />
            <h3 className="text-sm font-mono uppercase tracking-wider">Files</h3>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {renderFileTree(mockFileTree)}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="glass-surface border-b border-glass-border p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-sovereign-purple" />
              <span className="text-sm font-mono">{activeFile}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBuild}
              disabled={isBuilding}
              className={`
                px-4 py-1.5 rounded-lg border text-sm flex items-center gap-2 transition-all
                ${isBuilding 
                  ? "bg-space-gray border-glass-border text-muted-foreground" 
                  : "bg-sovereign-purple/20 border-sovereign-purple text-sovereign-purple hover:bg-sovereign-purple/30"
                }
              `}
            >
              {isBuilding ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Terminal className="w-4 h-4" />
                  </motion.div>
                  Building...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Shadow Build
                </>
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-1.5 bg-space-gray rounded-lg border border-glass-border hover:border-glass-border-hover transition-colors text-sm flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save
            </motion.button>
          </div>
        </div>

        {/* Monaco Editor */}
        <div className="flex-1 overflow-hidden relative">
          <Editor
            height="100%"
            defaultLanguage="rust"
            value={code}
            onChange={(value) => setCode(value || "")}
            onMount={handleEditorMount}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: "JetBrains Mono, monospace",
              lineNumbers: "on",
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              padding: { top: 16, bottom: 16 },
            }}
          />
          
          {/* Code Map Overlay */}
          <CodeMapVisualization />
        </div>
      </div>

      {/* AI Sidebar */}
      <div className="w-96 glass-surface border-l border-glass-border flex flex-col">
        <div className="p-4 border-b border-glass-border">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sovereign-purple" />
            <h3 className="text-sm font-mono uppercase tracking-wider">Vibe Coding</h3>
          </div>
          <p className="text-xs text-muted-foreground mt-1">AI Pair Programmer</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {aiMessages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`
                p-3 rounded-lg text-sm
                ${msg.role === "user" 
                  ? "bg-sovereign-purple/20 border border-sovereign-purple/30 ml-8" 
                  : "bg-space-gray/50 border border-glass-border mr-8"
                }
              `}
            >
              <div className="flex items-center gap-2 mb-2">
                {msg.role === "assistant" && <Sparkles className="w-3 h-3 text-sovereign-purple" />}
                <span className="text-xs font-mono text-muted-foreground">
                  {msg.role === "user" ? "You" : "Vesper"}
                </span>
              </div>
              <p className="text-sm">{msg.content}</p>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleAISubmit} className="p-4 border-t border-glass-border">
          <div className="flex gap-2">
            <input
              type="text"
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              placeholder="Ask AI to modify code..."
              className="flex-1 px-3 py-2 bg-space-gray border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-colors text-sm"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-4 py-2 sovereign-gradient rounded-lg"
            >
              <MessageSquare className="w-4 h-4" />
            </motion.button>
          </div>
        </form>
      </div>
    </div>
  );
}