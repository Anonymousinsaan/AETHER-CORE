import { LogicBitConverter } from "../storage/logicBitConverter";

export interface NexusIdentity {
    aeId: string;
    handle: string;
    alias: string;
    gmail: string;
    hardwareId: string;
    manifestDate: string;
    isManifested: boolean;
}

const TACTICAL_PREFIXES = ["OBSIDIAN", "KODIAK", "TITAN", "COBALT", "ONYX", "VORTEX", "APEX", "ZENITH", "IVORY", "QUARTZ"];
const TACTICAL_SUFFIXES = ["VANGUARD", "PROTOCOL", "AEGIS", "CORE", "PULSE", "GRID", "NODE", "STRIKE", "PHANTOM", "SHADOW"];

class SovereignNexus {
    private static STORAGE_KEY = "aether_nexus_identity";

    /**
     * Manifests the Genesis Identity for the user Ayush01.
     * Deterministically generates IDs and Aliases.
     */
    static manifest(gmail: string, hardwareId: string): NexusIdentity {
        const handle = "Ayush01";
        
        // Generate a deterministic Tactical Alias
        const seed = LogicBitConverter.convert(`${handle}-${gmail}-${hardwareId}`);
        const prefixIdx = parseInt(seed.substring(2, 4), 16) % TACTICAL_PREFIXES.length;
        const suffixIdx = parseInt(seed.substring(4, 6), 16) % TACTICAL_SUFFIXES.length;
        const num = parseInt(seed.substring(6, 8), 16) % 999;
        
        const alias = `${TACTICAL_PREFIXES[prefixIdx]}_${TACTICAL_SUFFIXES[suffixIdx]}-${num.toString().padStart(3, '0')}`;
        const aeId = `AE_ID_${seed.substring(2).toUpperCase()}`;

        const identity: NexusIdentity = {
            aeId,
            handle,
            alias,
            gmail,
            hardwareId,
            manifestDate: new Date().toISOString(),
            isManifested: true
        };

        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(identity));
        console.log(`[GENESIS] Identity Manifested: ${alias} (${aeId})`);
        return identity;
    }

    static getIdentity(): NexusIdentity | null {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        if (!stored) return null;
        return JSON.parse(stored);
    }

    static clearIdentity() {
        localStorage.removeItem(this.STORAGE_KEY);
    }

    /**
     * Simulates fetching Hardware ID via command line hooks.
     */
    static async fetchHardwareId(): Promise<string> {
        // In a real implementation with working Rust, this calls get_device_fingerprint
        // Simulation for now:
        return "HW-77X-B42-V99"; 
    }
}

export default SovereignNexus;
