import {
    Files,
    Search,
    GitBranch,
    Bug,
    Blocks,
    Settings,
    User
} from "lucide-react";

interface ActivityBarProps {
    activeView: string;
    setActiveView: (view: string) => void;
}

export function ActivityBar({ activeView, setActiveView }: ActivityBarProps) {
    const topIcons = [
        { id: "explorer", icon: Files, label: "Explorer" },
        { id: "search", icon: Search, label: "Search" },
        { id: "git", icon: GitBranch, label: "Source Control" },
        { id: "debug", icon: Bug, label: "Run and Debug" },
        { id: "extensions", icon: Blocks, label: "Mesh Extensions" },
    ];

    return (
        <div className="w-12 bg-space-black flex flex-col items-center py-2 border-r border-glass-border select-none">
            <div className="flex flex-col gap-1 w-full">
                {topIcons.map((item) => (
                    <ActivityIcon
                        key={item.id}
                        {...item}
                        isActive={activeView === item.id}
                        onClick={() => setActiveView(item.id)}
                    />
                ))}
            </div>

            <div className="mt-auto flex flex-col gap-1 w-full">
                <ActivityIcon
                    id="profile"
                    icon={User}
                    label="Aether Identity"
                    isActive={activeView === "profile"}
                    onClick={() => setActiveView("profile")}
                    isProfile
                />
                <ActivityIcon
                    id="settings"
                    icon={Settings}
                    label="Settings"
                    isActive={activeView === "settings"}
                    onClick={() => setActiveView("settings")}
                />
            </div>
        </div>
    );
}

function ActivityIcon({ icon: Icon, isActive, onClick, label, isProfile }: any) {
    return (
        <button
            onClick={onClick}
            className={`
        relative w-full h-12 flex items-center justify-center group
        transition-colors
        ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}
      `}
            title={label}
        >
            {isActive && (
                <div className="absolute left-0 w-0.5 h-full bg-sovereign-purple" />
            )}

            {isProfile ? (
                <div className={`
                    w-7 h-7 rounded-full border border-glass-border flex items-center justify-center overflow-hidden transition-all
                    ${isActive ? "ring-2 ring-sovereign-purple ring-offset-2 ring-offset-space-black" : "opacity-60 group-hover:opacity-100"}
                `}>
                    <div className="w-full h-full bg-sovereign-purple/20 flex items-center justify-center">
                        <User className="w-4 h-4 text-sovereign-purple" />
                    </div>
                </div>
            ) : (
                <Icon className={`w-6 h-6 ${isActive ? "opacity-100" : "opacity-60 group-hover:opacity-100"}`} strokeWidth={1.5} />
            )}
        </button>
    );
}
