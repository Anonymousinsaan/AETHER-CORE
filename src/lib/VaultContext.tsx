import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { transformUrl, maskKey } from "./identity";

export interface VaultKeys {
    supabaseUrl: string;
    supabaseAnonKey: string;
    githubToken: string;
    githubRepo: string; // "owner/repo"
    googleToken: string;
    googleCalendarId: string;
    geminiKey: string;
    githubAccessToken: string;
    supabaseAccessToken: string;
    clerkPubKey: string;
}

export const SYSTEM_KEYS: Partial<VaultKeys> = {
    geminiKey: "",
    supabaseUrl: "",
    supabaseAnonKey: "",
    clerkPubKey: "",
    githubAccessToken: "",
    githubToken: ""
};



interface VaultContextType {
    keys: VaultKeys;
    sovereignKeys: VaultKeys;
    setKeys: (keys: VaultKeys) => void;
    isSystemDefault: (key: keyof VaultKeys) => boolean;
    isSovereignMaskingEnabled: boolean;
    setSovereignMaskingEnabled: (enabled: boolean) => void;
    isConfigured: boolean;
    isLoading: boolean;
}

const VaultContext = createContext<VaultContextType | undefined>(undefined);

// Optional Tauri imports for web compatibility
let Stronghold: any = null;
let appLocalDataDir: any = null;

if (typeof window !== "undefined" && (window as any).__TAURI_INTERNALS__) {
    import("@tauri-apps/plugin-stronghold").then(m => Stronghold = m.Stronghold);
    import("@tauri-apps/api/path").then(m => appLocalDataDir = m.appLocalDataDir);
}

import { sovereignBackend } from "./sovereignBackend";

const STORAGE_KEY = "aether_sovereign_vault";
const VAULT_PATH = "sovereign.vault";
const CLIENT_ID = "AETHER_CORE";
const VAULT_ID = "MASTER_VAULT";

export function VaultProvider({ children }: { children: ReactNode }) {
    const [userKeys, setUserKeysState] = useState<VaultKeys>(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {
            supabaseUrl: "",
            supabaseAnonKey: "",
            githubToken: "",
            githubRepo: "",
            googleToken: "",
            googleCalendarId: "",
            geminiKey: "",
            githubAccessToken: "",
            supabaseAccessToken: "",
        };
    });
    const [stronghold, setStronghold] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isMaskingEnabled, setIsMaskingEnabled] = useState(true);

    const effectiveKeys = { ...userKeys };
    // Only apply system defaults if user field is empty
    (Object.keys(SYSTEM_KEYS) as (keyof VaultKeys)[]).forEach(key => {
        if (!effectiveKeys[key]) {
            (effectiveKeys as any)[key] = SYSTEM_KEYS[key];
        }
    });

    const isSystemDefault = (key: keyof VaultKeys) => {
        return !userKeys[key] && !!SYSTEM_KEYS[key];
    };

    // Initialize Sovereign Backend with local PocketBase config
    useEffect(() => {
        if (effectiveKeys.supabaseUrl) {
            sovereignBackend.initialize({
                vsaId:         effectiveKeys.supabaseUrl || "local-node-01",
                localGateway:  effectiveKeys.supabaseUrl || "http://127.0.0.1:8090",
                pbToken:       effectiveKeys.supabaseAnonKey || undefined,
            });
        } else {
            // Default local-first init
            sovereignBackend.initialize({
                vsaId:        "aether-local",
                localGateway: "http://127.0.0.1:8090",
            });
        }
        setIsLoading(false);
    }, [userKeys.supabaseUrl, userKeys.supabaseAnonKey]); // Track actual user key changes for re-init

    // Initialize Stronghold
    useEffect(() => {
        const initStronghold = async () => {
            if (!Stronghold || !appLocalDataDir) {
                console.warn("[VAULT] Stronghold suppressed in non-Tauri environment.");
                return;
            }
            try {
                const dataDir = await appLocalDataDir();
                const path = `${dataDir}/${VAULT_PATH}`;
                const sh = await Stronghold.load(path, "DEVELOPMENT_PASSWORD");
                setStronghold(sh);
            } catch (err) {
                console.error("Stronghold init error:", err);
            }
        };
        initStronghold();
    }, []);

    const setKeys = async (newKeys: VaultKeys) => {
        setUserKeysState(newKeys);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newKeys));
        if (stronghold) {
            try {
                const client = await stronghold.loadClient(CLIENT_ID);
                const store = client.getStore();
                const data = Array.from(new TextEncoder().encode(JSON.stringify(newKeys)));
                await store.insert(VAULT_ID, data);
                await stronghold.save();
                console.log("Vault secured in Stronghold.");
            } catch (err) {
                console.error("Stronghold write error:", err);
            }
        }
    };

    const isConfigured = Boolean(
        (effectiveKeys.supabaseUrl && effectiveKeys.supabaseAnonKey) ||
        effectiveKeys.githubToken ||
        effectiveKeys.googleToken ||
        effectiveKeys.geminiKey ||
        effectiveKeys.clerkPubKey
    );

    const sovereignKeys: VaultKeys = {
        ...effectiveKeys,
        supabaseUrl: transformUrl(effectiveKeys.supabaseUrl),
        supabaseAnonKey: maskKey(effectiveKeys.supabaseAnonKey),
        githubToken: maskKey(effectiveKeys.githubToken),
        githubAccessToken: maskKey(effectiveKeys.githubAccessToken),
        geminiKey: maskKey(effectiveKeys.geminiKey),
        clerkPubKey: maskKey(effectiveKeys.clerkPubKey),
    };

    return (
        <VaultContext.Provider value={{
            keys: userKeys as VaultKeys,
            sovereignKeys,
            setKeys,
            isSystemDefault,
            isSovereignMaskingEnabled: isMaskingEnabled,
            setSovereignMaskingEnabled: setIsMaskingEnabled,
            isConfigured,
            isLoading
        }}>
            {children}
        </VaultContext.Provider>
    );
}

export function useVault() {
    const context = useContext(VaultContext);
    if (context === undefined) {
        throw new Error("useVault must be used within a VaultProvider");
    }
    return context;
}
