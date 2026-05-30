import { Outlet } from "react-router-dom";
import { ManagementSidebar } from "./ManagementSidebar";

export function ManagementLayout() {
    return (
        <div className="flex h-full w-full bg-space-black/20">
            <ManagementSidebar />
            <div className="flex-1 overflow-hidden relative">
                <Outlet />
            </div>
        </div>
    );
}
