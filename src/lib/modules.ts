// Module persistence and configuration
const STORAGE_KEY = 'aether_enabled_modules';

export interface ModuleConfig {
    id: string;
    name: string;
    description: string;
    icon: string;
    enabled: boolean;
    ramEstimate: number; // in MB
    category: 'core' | 'data' | 'dev' | 'productivity';
    path?: string;
}

export const DEFAULT_MODULES: ModuleConfig[] = [
    {
        id: 'studio',
        name: 'Database Studio',
        description: 'Real-time visual database editor',
        icon: 'Database',
        enabled: true,
        ramEstimate: 45,
        category: 'data',
    },
    {
        id: 'vcs',
        name: 'Version Control',
        description: 'Git integration and repository management',
        icon: 'GitBranch',
        enabled: true,
        ramEstimate: 35,
        category: 'dev',
    },
    {
        id: 'agents',
        name: 'AI Architect',
        description: 'Autonomous agent network',
        icon: 'Bot',
        enabled: true,
        ramEstimate: 55,
        category: 'core',
    },
    {
        id: 'ide',
        name: 'IDE Room',
        description: 'Code editor with Monaco',
        icon: 'Code',
        enabled: true,
        ramEstimate: 75,
        category: 'dev',
    },
    {
        id: 'tasks',
        name: 'Task Tracker',
        description: 'Kanban board and task management',
        icon: 'CheckSquare',
        enabled: false,
        ramEstimate: 30,
        category: 'productivity',
    },
    {
        id: 'ship',
        name: 'Sovereign Ship',
        description: 'Fleet deployment and management',
        icon: 'Ship',
        enabled: true,
        ramEstimate: 50,
        category: 'dev',
    },
    {
        id: 'manager',
        name: 'Aether Manager',
        description: 'Advanced project and cycle management',
        icon: 'LayoutDashboard',
        enabled: true,
        ramEstimate: 40,
        category: 'productivity',
    },
];

// Load enabled modules from localStorage
export function loadEnabledModules(): Record<string, boolean> {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (err) {
        console.error('Failed to load module config:', err);
    }

    // Return defaults
    return DEFAULT_MODULES.reduce((acc, mod) => {
        acc[mod.id] = mod.enabled;
        return acc;
    }, {} as Record<string, boolean>);
}

// Save enabled modules to localStorage
export function saveEnabledModules(enabled: Record<string, boolean>): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(enabled));
    } catch (err) {
        console.error('Failed to save module config:', err);
    }
}

// Get module configuration
export function getModuleConfig(moduleId: string): ModuleConfig | undefined {
    return DEFAULT_MODULES.find(m => m.id === moduleId);
}

// Get all modules with current enabled state
export function getAllModules(): ModuleConfig[] {
    const enabled = loadEnabledModules();
    return DEFAULT_MODULES.map(mod => ({
        ...mod,
        enabled: enabled[mod.id] ?? mod.enabled,
    }));
}
