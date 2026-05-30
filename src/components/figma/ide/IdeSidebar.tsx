import { FolderTree, Search, GitBranch, Bug, Blocks, MoreHorizontal, ChevronDown } from "lucide-react";
import { useModules } from "../../../lib/ModuleContext";
import { SearchView } from "./SearchView";
import { GitView } from "./GitView";
import { ProfileView } from "./ProfileView";
import { SettingsView } from "./SettingsView";

interface IdeSidebarProps {
    activeView: string;
    onFileClick?: (fileName: string) => void;
}

export function IdeSidebar({ activeView, onFileClick }: IdeSidebarProps) {
    const { modules } = useModules();

    const getTitle = () => {
        switch (activeView) {
            case "explorer": return "Explorer";
            case "search": return "Search";
            case "git": return "Source Control";
            case "debug": return "Run & Debug";
            case "extensions": return "Mesh Hub";
            case "profile": return "Aether Identity";
            case "settings": return "Configuration";
            default: return "";
        }
    };

    return (
        <div className="w-64 bg-space-black/95 border-r border-glass-border flex flex-col select-none">
            <div className="h-9 px-4 flex items-center justify-between bg-black/20">
                <span className="text-[10px] uppercase tracking-[0.2em] font-black text-foreground/70">
                    {getTitle()}
                </span>
                <button className="p-1 hover:bg-white/5 rounded text-muted-foreground hover:text-foreground transition-colors">
                    <MoreHorizontal className="w-3.5 h-3.5" />
                </button>
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar">
                {activeView === "explorer" && (
                    <div className="py-2">
                        <CollapsibleSection title="AETHER CORE [GIT]" isOpen={true}>
                            <div className="pl-4 space-y-0.5 mt-1">
                                <FolderItem title="src" isOpen={true}>
                                    <div className="pl-4 space-y-0.5">
                                        <FolderItem title="components" isOpen={false} />
                                        <FolderItem title="lib" isOpen={false} />
                                        <FileItem name="main.tsx" onClick={() => onFileClick?.("src/main.tsx")} />
                                        <FileItem name="routes.tsx" onClick={() => onFileClick?.("src/routes.tsx")} />
                                        <FileItem name="index.css" onClick={() => onFileClick?.("src/index.css")} />
                                    </div>
                                </FolderItem>
                                <FolderItem title="public" isOpen={false} />
                                <FileItem name="package.json" onClick={() => onFileClick?.("package.json")} />
                                <FileItem name="tsconfig.json" onClick={() => onFileClick?.("tsconfig.json")} />
                                <FileItem name="vite.config.ts" onClick={() => onFileClick?.("vite.config.ts")} />
                            </div>
                        </CollapsibleSection>

                        <CollapsibleSection title="MESH PROTOCOLS" isOpen={true}>
                            <div className="pl-4 space-y-0.5 mt-1">
                                {modules.map(mod => (
                                    <FileItem key={mod.id} name={`${mod.name}.protocol`} onClick={() => onFileClick?.(`${mod.name}.protocol`)} />
                                ))}
                            </div>
                        </CollapsibleSection>
                    </div>
                )}
                {activeView === "search" && <SearchView />}
                {activeView === "profile" && <ProfileView />}
                {activeView === "settings" && <SettingsView />}


            </div>
        </div>
    );
}

function CollapsibleSection({ title, children, isOpen }: any) {
    return (
        <div className="mb-1">
            <button className="w-full flex items-center gap-1 px-1 py-1 hover:bg-white/5 text-[10px] font-black uppercase tracking-widest group text-muted-foreground hover:text-foreground transition-colors">
                <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                {title}
            </button>
            {isOpen && children}
        </div>
    );
}

function FolderItem({ title, isOpen, children }: any) {
    return (
        <div>
            <button className="w-full text-left px-2 py-1 hover:bg-white/5 text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-2 rounded-sm transition-all group">
                <ChevronDown className={`w-3 h-3 text-muted-foreground transition-transform ${isOpen ? '' : '-rotate-90'}`} />
                <FolderTree className="w-3.5 h-3.5 text-sovereign-purple" />
                <span className="font-mono">{title}</span>
            </button>
            {isOpen && children}
        </div>
    );
}

function FileItem({ name, onClick }: { name: string, type?: string, onClick?: () => void }) {
    return (
        <button
            onClick={onClick}
            className="w-full text-left px-2 py-1 hover:bg-sovereign-purple/10 text-[11px] font-mono text-muted-foreground hover:text-foreground flex items-center gap-2 rounded-sm transition-colors mx-1"
        >
            <div className="w-3.5 h-3.5 flex items-center justify-center">
                <span className="text-sovereign-teal/60 font-black text-[8px]">JS</span>
            </div>
            {name}
        </button>
    );
}

function ActivityIcon({ activeView }: { activeView: string }) {
    switch (activeView) {
        case "search": return <Search className="w-12 h-12 mx-auto" />;
        case "git": return <GitBranch className="w-12 h-12 mx-auto" />;
        case "debug": return <Bug className="w-12 h-12 mx-auto" />;
        case "extensions": return <Blocks className="w-12 h-12 mx-auto" />;
        default: return null;
    }
}
