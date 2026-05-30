import { createBrowserRouter } from "react-router-dom";
import { ShellLayout } from "./components/figma/ShellLayout";
import { BentoDashboard } from "./components/figma/BentoDashboard";
import { StudioLayout } from "./components/figma/studio/StudioLayout";
import { TableEditor } from "./components/figma/studio/TableEditor";
import { SqlEditor } from "./components/figma/studio/SqlEditor";
import { AuthManager } from "./components/figma/studio/AuthManager";
import { StorageExplorer } from "./components/figma/studio/StorageExplorer";
import { DatabaseManager } from "./components/figma/studio/DatabaseManager";
import { EdgeFunctions } from "./components/figma/studio/EdgeFunctions";
import { Observability } from "./components/figma/studio/Observability";
import { Settings } from "./components/figma/studio/Settings";
import { IDERoom } from "./components/figma/IDERoom";
import { SovereignVault } from "./components/figma/SovereignVault";
import { Agents } from "./pages/Agents";
import { Ship } from "./pages/Ship";

import { ManagementLayout } from "./components/figma/management/ManagementLayout";

import { IssueTracker } from "./components/figma/management/IssueTracker";
import { MergeRequests } from "./components/figma/management/MergeRequests";
import { Pipelines } from "./components/figma/management/Pipelines";
import { Analytics } from "./components/figma/management/Analytics";
import { Cycles } from "./components/figma/management/Cycles";
import { ModulesRegistry } from "./components/figma/management/ModulesRegistry";
import { Pages } from "./components/figma/management/Pages";

// Note: We will gradually rewire these to use our existing Contexts and logic
export const router = createBrowserRouter([
    {
        path: "/",
        element: <ShellLayout />,
        children: [
            { index: true, element: <BentoDashboard /> },
            {
                path: "studio",
                element: <StudioLayout />,
                children: [
                    { index: true, element: <TableEditor /> },
                    { path: "sql", element: <SqlEditor /> },
                    { path: "auth", element: <AuthManager /> },
                    { path: "storage", element: <StorageExplorer /> },
                    { path: "database", element: <DatabaseManager /> },
                    { path: "functions", element: <EdgeFunctions /> },
                    { path: "observability", element: <Observability /> },
                    { path: "settings", element: <Settings /> },
                ]
            },
            {
                path: "manager",
                element: <ManagementLayout />,
                children: [
                    { index: true, element: <div className="p-8"><h1 className="text-2xl font-mono uppercase font-black text-foreground">Aether Manager</h1></div> },
                    { path: "issues", element: <IssueTracker /> },
                    { path: "cycles", element: <Cycles /> },
                    { path: "modules", element: <ModulesRegistry /> },
                    { path: "pages", element: <Pages /> },
                    { path: "mrs", element: <MergeRequests /> },
                    { path: "pipelines", element: <Pipelines /> },
                    { path: "analytics", element: <Analytics /> },
                ]
            },
            { path: "agents", element: <Agents /> },
            { path: "ship", element: <Ship /> },
            { path: "ide", element: <IDERoom /> },
            { path: "vault", element: <SovereignVault /> },
        ],
    },
]);
