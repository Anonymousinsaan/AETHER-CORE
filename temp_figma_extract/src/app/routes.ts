import { createBrowserRouter } from "react-router";
import { ShellLayout } from "./components/ShellLayout";
import { BentoDashboard } from "./components/BentoDashboard";
import { DataStudio } from "./components/DataStudio";
import { IDERoom } from "./components/IDERoom";
import { SovereignVault } from "./components/SovereignVault";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: ShellLayout,
    children: [
      { index: true, Component: BentoDashboard },
      { path: "studio", Component: DataStudio },
      { path: "ide", Component: IDERoom },
      { path: "vault", Component: SovereignVault },
    ],
  },
]);
