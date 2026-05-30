import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ModuleConfig, loadEnabledModules, saveEnabledModules, getAllModules } from './modules';

interface ModuleContextType {
    modules: ModuleConfig[];
    enabledModules: Record<string, boolean>;
    toggleModule: (moduleId: string) => void;
    isModuleEnabled: (moduleId: string) => boolean;
    getEnabledModules: () => ModuleConfig[];
}

const ModuleContext = createContext<ModuleContextType | undefined>(undefined);

export function ModuleProvider({ children }: { children: ReactNode }) {
    const [enabledModules, setEnabledModules] = useState<Record<string, boolean>>(() =>
        loadEnabledModules()
    );
    const [modules, setModules] = useState<ModuleConfig[]>(() => getAllModules());

    // Sync modules with enabled state
    useEffect(() => {
        setModules(getAllModules());
    }, [enabledModules]);

    const toggleModule = (moduleId: string) => {
        setEnabledModules(prev => {
            const updated = {
                ...prev,
                [moduleId]: !prev[moduleId],
            };
            saveEnabledModules(updated);
            return updated;
        });
    };

    const isModuleEnabled = (moduleId: string): boolean => {
        return enabledModules[moduleId] ?? false;
    };

    const getEnabledModules = (): ModuleConfig[] => {
        return modules.filter(mod => enabledModules[mod.id]);
    };

    return (
        <ModuleContext.Provider
            value={{
                modules,
                enabledModules,
                toggleModule,
                isModuleEnabled,
                getEnabledModules,
            }}
        >
            {children}
        </ModuleContext.Provider>
    );
}

export function useModules() {
    const context = useContext(ModuleContext);
    if (!context) {
        throw new Error('useModules must be used within ModuleProvider');
    }
    return context;
}
