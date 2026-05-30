import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { VaultProvider, useVault } from "./lib/VaultContext";
import { ProjectProvider } from "./lib/ProjectContext";
import { ModuleProvider } from "./lib/ModuleContext";
import SovereignNexus, { NexusIdentity } from "./lib/identity/SovereignNexus";
import { GenesisAuth } from "./components/auth/GenesisAuth";
import "./index.css";

// Self-Hosting Detection: Is Aether Core running within the Aether Mesh?
const isSelfHosted = typeof window !== "undefined" && (
  window.location.hostname.includes("aether-core.com") || 
  window.location.protocol === "nebula:"
);

if (isSelfHosted) {
  console.log("%c[SOVEREIGN] SELF-HOSTING MODE ACTIVE", "color: #00f5ff; font-weight: bold; background: #000; padding: 4px;");
}

function AppWrapper() {
  const [identity, setIdentity] = React.useState<NexusIdentity | null>(SovereignNexus.getIdentity());

  if (!identity) {
    return <GenesisAuth onManifest={(id) => setIdentity(id)} />;
  }

  return (
    <ProjectProvider>
      <ModuleProvider>
        <RouterProvider router={router} />
      </ModuleProvider>
    </ProjectProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <VaultProvider>
      <AppWrapper />
    </VaultProvider>
  </React.StrictMode>,
);
