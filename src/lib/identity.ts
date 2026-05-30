/**
 * Sovereign Identity Mapping Layer
 * Transforms legacy provider identifiers into Aether-native formats.
 */

export const SOVEREIGN_DOMAIN = "aether-core.com";

export function transformUrl(url: string): string {
    if (!url) return "";
    try {
        const urlObj = new URL(url);
        const parts = urlObj.hostname.split('.');
        if (parts.length >= 2) {
            // Take the project identifier (subdomain) and map it to aether-core.com
            const projectPrefix = parts[0];
            return `https://${projectPrefix}.${SOVEREIGN_DOMAIN}`;
        }
        return url;
    } catch {
        return url;
    }
}

export function maskKey(key: string): string {
    if (!key) return "";
    // Replace legacy prefixes (sk_, pk_, ghp_, etc) with AE_
    if (key.includes("_")) {
        const parts = key.split("_");
        return `AE_${parts[parts.length - 1]}`;
    }
    // If no underscore, just prefix it
    return `AE_${key.substring(0, 8)}...`;
}

export function getProviderFromUrl(url: string): "Supabase" | "Coolify" | "Pocketbase" | "GitHub" | "Sovereign" {
    if (url.includes("supabase")) return "Supabase";
    if (url.includes("coolify")) return "Coolify";
    if (url.includes("pocketbase")) return "Pocketbase";
    if (url.includes("github")) return "GitHub";
    return "Sovereign";
}
