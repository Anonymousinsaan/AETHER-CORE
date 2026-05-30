import { Outlet } from "react-router-dom";
import { StudioSidebar } from "./StudioSidebar";

export function StudioLayout() {
    return (
        <div className="flex h-full w-full bg-space-black/20">
            <StudioSidebar />
            <div className="flex-1 overflow-hidden relative">
                <Outlet />
            </div>
        </div>
    );
}
