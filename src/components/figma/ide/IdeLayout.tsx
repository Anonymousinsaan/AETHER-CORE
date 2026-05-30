import { useState } from "react";
import { IdeMenuBar } from "./IdeMenuBar";
import { ActivityBar } from "./ActivityBar";
import { IdeSidebar } from "./IdeSidebar";
import { IdePanel } from "./IdePanel";
import { IdeStatusBar } from "./IdeStatusBar";

interface IdeLayoutProps {
    children: React.ReactNode;
    onFileClick?: (fileName: string) => void;
    activeView?: string;
    onViewChange?: (view: string) => void;
}

export function IdeLayout({ children, onFileClick, activeView: externalActiveView, onViewChange }: IdeLayoutProps) {
    const [internalActiveView, setInternalActiveView] = useState("explorer");
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const activeView = externalActiveView !== undefined ? externalActiveView : internalActiveView;
    const setActiveView = onViewChange || setInternalActiveView;

    return (
        <div className="h-full w-full flex flex-col overflow-hidden bg-space-black text-foreground font-sans selection:bg-sovereign-purple/30">
            <IdeMenuBar />

            <div className="flex-1 flex overflow-hidden">
                <ActivityBar activeView={activeView} setActiveView={(view) => {
                    if (activeView === view) setIsSidebarOpen(!isSidebarOpen);
                    else {
                        setActiveView(view);
                        setIsSidebarOpen(true);
                    }
                }} />

                {isSidebarOpen && ['explorer', 'search'].includes(activeView) && (
                    <IdeSidebar activeView={activeView} onFileClick={onFileClick} />
                )}

                <div className="flex-1 flex flex-col overflow-hidden">
                    <div className="flex-1 relative overflow-hidden">
                        {children}
                    </div>
                    <IdePanel />
                </div>
            </div>

            <IdeStatusBar />
        </div>
    );
}
