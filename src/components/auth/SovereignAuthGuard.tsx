import React, { ReactNode, useEffect, useState } from "react";
import SovereignNexus, { NexusIdentity } from "../../lib/identity/SovereignNexus";

interface SovereignAuthGuardProps {
    children: ReactNode;
    fallback?: ReactNode;
}

/**
 * SovereignAuthGuard ensures that the user has manifested a Nexus Identity (Ayush01)
 * before accessing protected routes. It supersedes traditional cloud auth (Clerk).
 */
export function SovereignAuthGuard({ children, fallback }: SovereignAuthGuardProps) {
    const [identity, setIdentity] = useState<NexusIdentity | null>(SovereignNexus.getIdentity());

    useEffect(() => {
        // Listen for identity manifestation
        const interval = setInterval(() => {
            const current = SovereignNexus.getIdentity();
            if (JSON.stringify(current) !== JSON.stringify(identity)) {
                setIdentity(current);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [identity]);

    if (!identity) {
        return fallback || null;
    }

    return <>{children}</>;
}
