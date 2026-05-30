import { useState, useEffect } from "react";
import { sovereignBackend } from "../sovereignBackend";

/**
 * useSovereignQuery — Robust React hook for querying a local PocketBase collection.
 * 
 * Implements self-healing query retries and automatic reconnection logic
 * to handle offline states gracefully when the local daemon is booting up.
 */
export function useSovereignQuery(table: string | null) {
    const [data, setData]         = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError]       = useState<any>(null);
    const [isConnecting, setIsConnecting] = useState(false);

    useEffect(() => {
        if (!table) {
            setData([]);
            setIsLoading(false);
            return;
        }

        let isMounted = true;
        let retryTimer: any = null;
        let subscription: any = null;

        async function initialFetchWithRetry(attempt = 1) {
            try {
                if (attempt === 1) {
                    setIsLoading(true);
                    setError(null);
                }
                setIsConnecting(true);

                const result = await sovereignBackend.getRecords(table!);
                
                if (isMounted) {
                    const items = (result as any)?.items ?? result ?? [];
                    setData(Array.isArray(items) ? items : []);
                    setIsLoading(false);
                    setError(null);
                    setIsConnecting(false);

                    // Once initial query succeeds, bind SSE changes
                    bindRealtimeChanges();
                }
            } catch (err: any) {
                console.warn(`[PB] Query failed for '${table}' (attempt ${attempt}). Retrying in 4s...`);
                if (isMounted) {
                    setError(err);
                    setIsConnecting(true);
                    
                    // Retry with exponential backoff capping at 8 seconds
                    const delay = Math.min(2000 * Math.pow(1.5, attempt), 8000);
                    retryTimer = setTimeout(() => {
                        initialFetchWithRetry(attempt + 1);
                    }, delay);
                }
            }
        }

        function bindRealtimeChanges() {
            try {
                if (subscription) subscription.unsubscribe();
                
                subscription = sovereignBackend.subscribeToChanges(table!, (payload) => {
                    if (!isMounted) return;

                    const { action, record } = payload;

                    setData((prev) => {
                        if (action === "create") return [record, ...prev];
                        if (action === "update") return prev.map((row) => (row.id === record.id ? record : row));
                        if (action === "delete") return prev.filter((row) => row.id !== record.id);
                        return prev;
                    });
                });
            } catch (sseErr) {
                console.error("[PB] SSE subscription binding error:", sseErr);
            }
        }

        initialFetchWithRetry();

        return () => {
            isMounted = false;
            if (retryTimer) clearTimeout(retryTimer);
            if (subscription) subscription.unsubscribe();
        };
    }, [table]);

    return { data, isLoading, error, isConnecting };
}
