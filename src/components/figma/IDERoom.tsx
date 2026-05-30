import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MessageSquare, Play, Terminal, Bug, Box, GitBranch } from "lucide-react";
import Editor from "@monaco-editor/react";
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from "react-resizable-panels";
import { useModules } from "../../lib/ModuleContext";
import { IdeLayout } from "./ide/IdeLayout";
import { TerminalView } from "./ide/TerminalView";
import { DebugController } from "./ide/DebugController";
import { ExtensionsView } from "./ide/ExtensionsView";
import { GitView } from "./ide/GitView";

interface AIMessage {
  role: "user" | "assistant";
  content: string;
}

type SidebarView = 'explorer' | 'search' | 'git' | 'debug' | 'extensions';

export function IDERoom() {
  const { modules } = useModules();
  const [openTabs, setOpenTabs] = useState<string[]>(["src/main.tsx"]);
  const [activeFile, setActiveFile] = useState("src/main.tsx");
  const [code, setCode] = useState("");
  const [aiMessages, setAiMessages] = useState<AIMessage[]>([
    { role: "assistant", content: "I'm Vesper, your autonomous sovereign pair programmer. How can we improve AETHER CORE today?" },
  ]);
  const [aiInput, setAiInput] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);
  const [activeSidebarView, setActiveSidebarView] = useState<SidebarView>('explorer');
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);

  const editorRef = useRef<any>(null);

  const activeModule = modules.find(m => m.name === activeFile || m.path === activeFile);

  useEffect(() => {
    // Mock code fetching based on file
    if (activeFile.endsWith(".protocol") || activeModule) {
      const mod = activeModule || modules.find(m => `${m.name}.protocol` === activeFile);
      if (mod) {
        setCode(`// Module: ${mod.name}\n// Path: ${mod.path}\n\n${mod.description || "// No description"}`);
      }
    } else if (activeFile === "src/main.tsx") {
      setCode(`import React from 'react';\nimport ReactDOM from 'react-dom/client';\nimport App from './App';\n\nconst mesh = ReactDOM.createRoot(document.getElementById('root')!);\nmesh.render(<App />);`);
    } else if (activeFile === "package.json") {
      setCode(`{\n  "name": "aether-core",\n  "version": "5.0.0",\n  "private": true,\n  "dependencies": {\n    "react": "^18.2.0",\n    "framer-motion": "^10.0.0"\n  }\n}`);
    } else {
      setCode(`// Content for ${activeFile}\n// Awaiting protocol injection...`);
    }
  }, [activeFile, activeModule, modules]);

  const handleEditorMount = (editor: any, monaco: any) => {
    editorRef.current = editor;

    // Setup some basic Monaco configurations
    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      target: monaco.languages.typescript.ScriptTarget.Latest,
      allowNonTsExtensions: true,
      moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
      module: monaco.languages.typescript.ModuleKind.CommonJS,
      noEmit: true,
      esModuleInterop: true,
      jsx: monaco.languages.typescript.JsxEmit.React,
      reactNamespace: "React",
      allowJs: true,
      typeRoots: ["node_modules/@types"]
    });
  };

  const openFile = (fileName: string) => {
    if (!openTabs.includes(fileName)) {
      setOpenTabs([...openTabs, fileName]);
    }
    setActiveFile(fileName);
  };

  const closeTab = (e: React.MouseEvent, fileName: string) => {
    e.stopPropagation();
    const newTabs = openTabs.filter(t => t !== fileName);
    if (newTabs.length === 0) {
      setOpenTabs(["src/main.tsx"]);
      setActiveFile("src/main.tsx");
    } else {
      setOpenTabs(newTabs);
      if (activeFile === fileName) {
        setActiveFile(newTabs[newTabs.length - 1]);
      }
    }
  };

  const handleAISubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    setAiMessages([
      ...aiMessages,
      { role: "user", content: aiInput },
      { role: "assistant", content: `I'll orchestrate the autonomous agent task for: ${aiInput}. Analyzing current workspace state...` },
    ]);
    setAiInput("");
  };

  const handleBuild = () => {
    setIsBuilding(true);
    setTimeout(() => {
      setIsBuilding(false);
    }, 2000);
  };

  const renderSidebarContent = () => {
    switch (activeSidebarView) {
      case 'debug':
        return <DebugController />;
      case 'extensions':
        return <ExtensionsView />;
      case 'git':
        return <GitView />;
      case 'explorer':
      case 'search':
      default:
        // By default, the IdeLayout handles explorer/search, so we return null to let it handle it 
        // or we could embed them here if we completely refactor IdeLayout
        return null;
    }
  };

  return (
    <IdeLayout
      onFileClick={openFile}
      activeView={activeSidebarView}
      onViewChange={(view) => setActiveSidebarView(view as SidebarView)}
    >
      <div className="h-full flex overflow-hidden">

        {/* Dynamic Sidebar Content (Debug, VSX, Git) inserted if not Explorer/Search */}
        <AnimatePresence mode="wait">
          {['debug', 'extensions', 'git'].includes(activeSidebarView) && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 320, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="overflow-hidden flex-shrink-0 border-r border-glass-border bg-space-black"
              transition={{ duration: 0.2 }}
            >
              {renderSidebarContent()}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Editor & Terminal Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-space-black">

          <PanelGroup orientation="vertical">
            <Panel defaultSize={70} minSize={30}>
              <div className="flex-1 flex flex-col h-full min-w-0 bg-space-black">
                {/* Tabs Bar */}
                <div className="h-9 glass-surface border-b border-glass-border flex items-center select-none overflow-x-auto custom-scrollbar no-scrollbar">
                  {openTabs.map((tab) => (
                    <div
                      key={tab}
                      onClick={() => setActiveFile(tab)}
                      className={`
                                h-full flex items-center gap-2 px-3 border-r border-glass-border relative group
                                cursor-pointer min-w-[120px] transition-colors
                                ${activeFile === tab ? "bg-space-black/80" : "bg-space-black/30 hover:bg-space-black/50 text-muted-foreground"}
                            `}
                    >
                      {activeFile === tab && <div className="absolute top-0 left-0 w-full h-0.5 bg-sovereign-purple" />}
                      <span className="text-[11px] font-mono truncate">{tab.split('/').pop()}</span>
                      <button
                        onClick={(e) => closeTab(e, tab)}
                        className="text-[14px] leading-none opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all ml-auto"
                      >
                        ×
                      </button>
                    </div>
                  ))}

                  <div className="ml-auto sticky right-0 bg-space-black flex items-center gap-2 px-4 h-full border-l border-glass-border">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsTerminalOpen(!isTerminalOpen)}
                      className={`p-1.5 rounded-md transition-all ${isTerminalOpen ? "text-sovereign-purple" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      <Terminal className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleBuild}
                      disabled={isBuilding}
                      className={`
                            p-1.5 rounded-md transition-all
                            ${isBuilding ? "text-muted-foreground" : "text-sovereign-teal hover:bg-sovereign-teal/10"}
                        `}
                    >
                      <Play className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Editor */}
                <div className="flex-1 relative overflow-hidden">
                  <Editor
                    height="100%"
                    defaultLanguage="typescript"
                    value={code}
                    onChange={(value) => setCode(value || "")}
                    onMount={handleEditorMount}
                    theme="vs-dark"
                    options={{
                      minimap: { enabled: true, side: 'right', scale: 1, showSlider: 'mouseover' },
                      fontSize: 13,
                      fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace",
                      lineNumbers: "on",
                      scrollBeyondLastLine: false,
                      automaticLayout: true,
                      tabSize: 2,
                      padding: { top: 20, bottom: 20 },
                      cursorBlinking: "phase",
                      smoothScrolling: true,
                      bracketPairColorization: { enabled: true },
                      guides: { indentation: true, bracketPairs: true },
                      renderLineHighlight: "all",
                      selectionHighlight: true,
                      occurrencesHighlight: 'singleFile',
                      formatOnPaste: true,
                      suggest: {
                        showKeywords: true,
                        showSnippets: true,
                      }
                    }}
                  />
                </div>
              </div>
            </Panel>

            <AnimatePresence>
              {isTerminalOpen && (
                <>
                  <PanelResizeHandle className="h-1 bg-glass-border hover:bg-sovereign-purple transition-colors cursor-row-resize flex items-center justify-center">
                    <div className="w-8 h-1 rounded-full bg-white/20" />
                  </PanelResizeHandle>
                  <Panel defaultSize={30} minSize={15}>
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: '100%' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="h-full"
                    >
                      <TerminalView />
                    </motion.div>
                  </Panel>
                </>
              )}
            </AnimatePresence>

          </PanelGroup>
        </div>

        {/* Cognitive Side View (Vesper AI) */}
        <div className="w-80 glass-surface border-l border-glass-border flex flex-col bg-space-black/95 shadow-2xl">
          <div className="p-4 border-b border-glass-border flex items-center justify-between bg-black/20">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sovereign-purple shadow-glow-purple" />
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/80">Vesper AI</h3>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {aiMessages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`
                    p-3 rounded-xl text-sm border
                    ${msg.role === "user"
                    ? "bg-sovereign-purple/10 border-sovereign-purple/30 ml-4 font-bold"
                    : "bg-space-black/40 border-glass-border mr-4 shadow-xl shadow-black/20"
                  }
                `}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${msg.role === 'assistant' ? 'bg-sovereign-purple animate-pulse' : 'bg-muted-foreground'}`} />
                  <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest opacity-60">
                    {msg.role === "user" ? "Protocol" : "Vesper"}
                  </span>
                </div>
                <p className="text-[11px] font-mono leading-relaxed text-foreground/80">{msg.content}</p>
              </motion.div>
            ))}
          </div>

          <form onSubmit={handleAISubmit} className="p-4 bg-space-black border-t border-glass-border">
            <div className="relative group">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask Vesper to inject logic..."
                className="w-full pl-3 pr-10 py-3 bg-space-black border border-glass-border rounded-xl outline-none focus:border-sovereign-purple transition-all text-xs font-mono group-hover:border-glass-border-hover shadow-inner"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-sovereign-purple hover:bg-sovereign-purple/10 rounded-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </IdeLayout>
  );
}