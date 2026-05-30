import { GitBranch, Wifi, CheckCircle2, Bell } from "lucide-react";

export function IdeStatusBar() {
    return (
        <div className="h-6 bg-sovereign-purple text-white flex items-center px-4 justify-between select-none text-[11px] font-medium">
            <div className="flex items-center h-full">
                <button className="flex items-center gap-1.5 px-3 hover:bg-white/10 transition-colors h-full">
                    <Wifi className="w-3.5 h-3.5" />
                    <span>Remote: Aether-V5</span>
                </button>
                <button className="flex items-center gap-1.5 px-3 hover:bg-white/10 transition-colors h-full">
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>main*</span>
                </button>
                <button className="flex items-center gap-1.5 px-3 hover:bg-white/10 transition-colors h-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Synced</span>
                </button>
            </div>

            <div className="flex items-center h-full divide-x divide-white/10">
                <button className="px-3 hover:bg-white/10 transition-colors h-full">
                    UTF-8
                </button>
                <button className="px-3 hover:bg-white/10 transition-colors h-full">
                    TypeScript JSX
                </button>
                <button className="px-3 hover:bg-white/10 transition-colors h-full flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5" />
                    0
                </button>
            </div>
        </div>
    );
}
