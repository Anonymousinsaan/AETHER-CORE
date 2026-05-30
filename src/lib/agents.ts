import { listen } from "@tauri-apps/api/event";
import { invoke } from "@tauri-apps/api/core";

export interface LogEntry {
    id: string;
    agent: string;
    message: string;
    timestamp: string;
    type: "log" | "instruction" | "success" | "warning" | "error";
    replyTo?: string; // ID of log entry this is replying to
    status?: "working" | "idle" | "error";
    channel?: string; // Channel category (e.g., system, ghost-workers, instructions)
}

export interface AgentMetadata {
    id: string;
    name: string;
    status: "working" | "idle" | "error";
    capabilities: string[];
    lastActive: string;
}

export async function sendInstruction(message: string) {
    try {
        // Send to Rust backend
        await invoke("process_instruction", { instruction: message });
    } catch (err) {
        console.error("Failed to send instruction:", err);
    }
}

export async function onAgentLog(callback: (log: LogEntry) => void) {
    return await listen<LogEntry>("agent-log", (event) => {
        if (event && event.payload) {
            callback(event.payload);
        }
    });
}
