import { AGENT_PROMPTS, getSovereignPrompt, BASE_SOVEREIGN_KNOWLEDGE } from "./prompts";

export const AETHER_KNOWLEDGE_BASE = BASE_SOVEREIGN_KNOWLEDGE;

export function getSystemPrompt(agentName: string = "Architect") {
    const prompt = getSovereignPrompt(agentName as keyof typeof AGENT_PROMPTS);
    return `
    ${prompt}
    
    Instruction: Assist the administrator with high-fidelity control over the AETHER CORE ecosystem.
    Focus on autonomous orchestration of STUDIO, SHIP, and MANAGER modules.
    `;
}
