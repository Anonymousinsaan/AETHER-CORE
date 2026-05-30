import { Command } from "lucide-react";

export function IdeMenuBar() {
    const menus = ["File", "Edit", "Selection", "View", "Go", "Run", "Terminal", "Help"];

    return (
        <div className="h-8 bg-space-black border-b border-glass-border flex items-center px-4 gap-4 select-none">
            <div className="flex items-center gap-2 mr-4">
                <div className="w-4 h-4 rounded bg-sovereign-purple flex items-center justify-center">
                    <Command className="w-2.5 h-2.5 text-white" />
                </div>
            </div>

            {menus.map((menu) => (
                <button
                    key={menu}
                    className="text-[11px] text-muted-foreground hover:text-foreground hover:bg-white/5 px-2 py-0.5 rounded transition-colors"
                >
                    {menu}
                </button>
            ))}

            <div className="ml-auto text-[11px] text-muted-foreground font-mono uppercase tracking-widest opacity-50">
                AETHER CORE // ID ROOM
            </div>
        </div>
    );
}
