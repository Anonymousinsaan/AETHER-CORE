import { useState } from "react";
import {
    Settings,
    Type,
    Palette,
    Layout,
    Cpu,
    ChevronRight,
    ToggleLeft,
    ToggleRight
} from "lucide-react";

export function SettingsView() {
    const [settings, setSettings] = useState({
        minimap: true,
        telemetry: false,
        autoSave: true,
        fontLigatures: true,
    });

    const toggle = (key: keyof typeof settings) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="flex flex-col h-full bg-space-black select-none">
            <div className="p-4 border-b border-glass-border flex items-center gap-2 bg-black/20">
                <Settings className="w-4 h-4 text-sovereign-purple" />
                <h2 className="text-[10px] font-black uppercase tracking-[0.2em]">Aether Configuration</h2>
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar p-2 space-y-1">
                <SettingsHeader icon={Palette} title="Appearance" />
                <SettingsItem label="Theme" value="Sovereign Dark" hasArrow />
                <SettingsItem label="Primary Color" value="Purple/Teal" hasArrow />

                <SettingsHeader icon={Type} title="Editor" />
                <SettingsItem label="Font Family" value="JetBrains Mono" hasArrow />
                <SettingsItem label="Font Size" value="13px" hasArrow />
                <SettingsToggle label="Minimap" active={settings.minimap} onClick={() => toggle("minimap")} />
                <SettingsToggle label="Font Ligatures" active={settings.fontLigatures} onClick={() => toggle("fontLigatures")} />

                <SettingsHeader icon={Layout} title="Workbench" />
                <SettingsToggle label="Auto Save" active={settings.autoSave} onClick={() => toggle("autoSave")} />
                <SettingsItem label="Sidebar Location" value="Left" hasArrow />

                <SettingsHeader icon={Cpu} title="System" />
                <SettingsToggle label="Telemetry" active={settings.telemetry} onClick={() => toggle("telemetry")} />
            </div>

            <div className="p-4 border-t border-glass-border">
                <p className="text-[9px] text-muted-foreground/40 font-mono text-center">Version 5.0.1-sovereign</p>
            </div>
        </div>
    );
}

function SettingsHeader({ icon: Icon, title }: any) {
    return (
        <div className="px-3 pt-4 pb-2 text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground/40 flex items-center gap-2">
            <Icon className="w-3 h-3" /> {title}
        </div>
    );
}

function SettingsItem({ label, value, hasArrow }: any) {
    return (
        <div className="flex items-center justify-between px-3 py-2 rounded hover:bg-white/5 transition-colors cursor-pointer group">
            <span className="text-[11px] font-mono text-muted-foreground group-hover:text-foreground">{label}</span>
            <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-sovereign-purple/60">{value}</span>
                {hasArrow && <ChevronRight className="w-3 h-3 text-muted-foreground/30" />}
            </div>
        </div>
    );
}

function SettingsToggle({ label, active, onClick }: any) {
    return (
        <div onClick={onClick} className="flex items-center justify-between px-3 py-2 rounded hover:bg-white/5 transition-colors cursor-pointer group">
            <span className="text-[11px] font-mono text-muted-foreground group-hover:text-foreground">{label}</span>
            {active ? (
                <ToggleRight className="w-5 h-5 text-sovereign-teal" />
            ) : (
                <ToggleLeft className="w-5 h-5 text-muted-foreground/20" />
            )}
        </div>
    );
}
