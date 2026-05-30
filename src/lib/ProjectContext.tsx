import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Project {
    id: string;
    name: string;
    path: string;
    vcsRepo?: string;
    supabaseTable?: string;
    googleFolderId?: string;
    integrations: {
        github: boolean;
        google: boolean;
        supabase: boolean;
    };
}

interface ProjectContextType {
    projects: Project[];
    activeProject: Project | null;
    setActiveProject: (p: Project | null) => void;
    addProject: (p: Project) => void;
    updateProject: (id: string, updates: Partial<Project>) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

const PROJECTS_KEY = "aether_projects_v1";

export function ProjectProvider({ children }: { children: ReactNode }) {
    const [projects, setProjects] = useState<Project[]>(() => {
        const saved = localStorage.getItem(PROJECTS_KEY);
        return saved ? JSON.parse(saved) : [];
    });
    const [activeProject, setActiveProject] = useState<Project | null>(null);

    useEffect(() => {
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
    }, [projects]);

    const addProject = (p: Project) => {
        setProjects(prev => [...prev, p]);
        setActiveProject(p);
    };

    const updateProject = (id: string, updates: Partial<Project>) => {
        setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
        if (activeProject?.id === id) {
            setActiveProject(prev => prev ? { ...prev, ...updates } : null);
        }
    };

    return (
        <ProjectContext.Provider value={{ projects, activeProject, setActiveProject, addProject, updateProject }}>
            {children}
        </ProjectContext.Provider>
    );
}

export function useProjects() {
    const context = useContext(ProjectContext);
    if (!context) throw new Error("useProjects must be used within ProjectProvider");
    return context;
}
