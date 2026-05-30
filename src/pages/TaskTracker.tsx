import { useState } from 'react';
import { SquareCheck, Plus, Trash2, GripVertical, RefreshCw, ExternalLink, MessageSquare, Calendar, Tag, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { useVault } from '../lib/VaultContext';
import { useProjects } from '../lib/ProjectContext';
import { fetchGitHubIssues } from '../lib/integrations';

interface Task {
    id: string;
    title: string;
    status: 'todo' | 'inprogress' | 'done';
    priority: 'low' | 'medium' | 'high';
    createdAt: string;
    description?: string;
    source?: 'local' | 'github';
    githubNumber?: number;
    labels?: string[];
}

const INITIAL_TASKS: Task[] = [
    {
        id: '1',
        title: 'Implement module switcher UI',
        status: 'inprogress',
        priority: 'high',
        createdAt: new Date().toISOString(),
    },
    {
        id: '2',
        title: 'Enhance Data Studio with real-time sync',
        status: 'todo',
        priority: 'high',
        createdAt: new Date().toISOString(),
    },
];

export function TaskTracker() {
    const { keys } = useVault();
    const { activeProject } = useProjects();
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [isSyncing, setIsSyncing] = useState(false);

    const syncWithGitHub = async () => {
        if (!activeProject?.vcsRepo || !keys.githubToken) return;
        setIsSyncing(true);
        const issues = await fetchGitHubIssues(keys.githubToken, activeProject.vcsRepo);

        const githubTasks: Task[] = issues.map(issue => ({
            id: issue.id,
            title: issue.title,
            status: issue.status === 'open' ? 'todo' : 'done',
            priority: 'medium',
            createdAt: new Date().toISOString(),
            source: 'github',
            githubNumber: issue.number,
            labels: issue.labels
        }));

        setTasks(prev => {
            const localOnly = prev.filter(t => t.source !== 'github');
            return [...localOnly, ...githubTasks];
        });
        setIsSyncing(false);
    };

    const addTask = () => {
        if (!newTaskTitle.trim()) return;

        const newTask: Task = {
            id: Date.now().toString(),
            title: newTaskTitle,
            status: 'todo',
            priority: 'medium',
            createdAt: new Date().toISOString(),
        };

        setTasks([...tasks, newTask]);
        setNewTaskTitle('');
    };

    const deleteTask = (id: string) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const moveTask = (id: string, newStatus: Task['status']) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
    };

    const columns: { status: Task['status']; title: string; color: string }[] = [
        { status: 'todo', title: 'To Do', color: 'slate' },
        { status: 'inprogress', title: 'In Progress', color: 'purple' },
        { status: 'done', title: 'Done', color: 'emerald' },
    ];

    return (
        <div className="h-full flex flex-col space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <header className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <SquareCheck className="w-5 h-5 text-purple-400" />
                        <span className="text-xs font-bold text-purple-400 uppercase tracking-[0.2em]">Productivity</span>
                    </div>
                    <h1 className="text-4xl font-bold text-white tracking-tight">
                        Task <span className="text-cosmic-gradient">Tracker</span>
                    </h1>
                    <p className="text-slate-400 mt-2">Sovereign task management with AI-powered insights</p>
                </div>
                <div className="flex items-center gap-3">
                    {activeProject?.vcsRepo && (
                        <button
                            onClick={syncWithGitHub}
                            disabled={isSyncing}
                            className="cosmic-button flex items-center gap-2"
                        >
                            <RefreshCw className={cn("w-4 h-4", isSyncing && "animate-spin")} />
                            {isSyncing ? "Syncing..." : "Sync GitHub"}
                        </button>
                    )}
                </div>
            </header>

            {/* Add Task */}
            <div className="cosmic-glass p-4 rounded-2xl">
                <form onSubmit={(e) => { e.preventDefault(); addTask(); }} className="flex gap-3">
                    <input
                        type="text"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        placeholder="Add new task..."
                        className="flex-1 bg-black/40 border border-purple-400/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-400/50 focus:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all"
                    />
                    <button
                        type="submit"
                        className="cosmic-button-outline flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Task
                    </button>
                </form>
            </div>

            {/* Kanban Board */}
            <div className="flex-1 grid grid-cols-3 gap-6 min-h-0">
                {columns.map((column) => (
                    <div key={column.status} className="flex flex-col min-h-0">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-bold text-white uppercase tracking-widest">
                                {column.title}
                            </h3>
                            <span className="text-xs font-bold text-slate-500">
                                {tasks.filter(t => t.status === column.status).length}
                            </span>
                        </div>

                        <div className="flex-1 cosmic-glass rounded-2xl p-4 space-y-3 overflow-y-auto custom-scrollbar">
                            <AnimatePresence>
                                {tasks
                                    .filter(task => task.status === column.status)
                                    .map((task) => (
                                        <motion.div
                                            key={task.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            onClick={() => setSelectedTask(task)}
                                            className="bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-xl p-4 space-y-3 group hover:border-purple-400/30 transition-all cursor-pointer"
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="flex flex-col gap-1 flex-1">
                                                    {task.source === 'github' && (
                                                        <span className="text-[8px] font-black text-purple-400 uppercase tracking-widest flex items-center gap-1">
                                                            <Tag className="w-2 h-2" /> GH-{task.githubNumber}
                                                        </span>
                                                    )}
                                                    <p className="text-sm text-slate-200 leading-relaxed font-medium">
                                                        {task.title}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-500/20 rounded"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5 text-red-400" />
                                                </button>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded ${task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                                    task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                                        'bg-slate-500/20 text-slate-400'
                                                    }`}>
                                                    {task.priority}
                                                </span>
                                                <div className="flex-1" />
                                                <div className="flex gap-2">
                                                    {column.status !== 'todo' && (
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); moveTask(task.id, 'todo'); }}
                                                            className="text-[8px] font-bold text-slate-500 hover:text-purple-400 transition-colors"
                                                        >
                                                            ← TODO
                                                        </button>
                                                    )}
                                                    {column.status !== 'inprogress' && (
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); moveTask(task.id, 'inprogress'); }}
                                                            className="text-[8px] font-bold text-slate-500 hover:text-purple-400 transition-colors"
                                                        >
                                                            → PROGRESS
                                                        </button>
                                                    )}
                                                    {column.status !== 'done' && (
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); moveTask(task.id, 'done'); }}
                                                            className="text-[8px] font-bold text-slate-500 hover:text-purple-400 transition-colors"
                                                        >
                                                            ✓ DONE
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                            </AnimatePresence>
                        </div>
                    </div>
                ))}
            </div>

            {/* Task Detail Modal */}
            <AnimatePresence>
                {selectedTask && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="w-full max-w-2xl cosmic-glass border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(139,92,246,0.3)]"
                        >
                            <div className="p-8 space-y-8">
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-3">
                                            <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-widest border border-purple-500/20">
                                                {selectedTask.status}
                                            </span>
                                            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                                                <Calendar className="w-3 h-3" /> Created {new Date(selectedTask.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h2 className="text-2xl font-bold text-white mt-4 leading-tight">{selectedTask.title}</h2>
                                    </div>
                                    <button
                                        onClick={() => setSelectedTask(null)}
                                        className="p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-500"
                                    >
                                        <Plus className="w-6 h-6 rotate-45" />
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                            <MessageSquare className="w-3 h-3" /> Description
                                        </h4>
                                        <p className="text-slate-300 text-sm leading-relaxed">
                                            {selectedTask.description || "No description provided for this node. AI analysis suggests the core objective is localized within the binary stream."}
                                        </p>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="space-y-3">
                                            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Metadata</h4>
                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5">
                                                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Priority</span>
                                                    <span className="text-[10px] text-white font-black uppercase tracking-widest">{selectedTask.priority}</span>
                                                </div>
                                                <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5">
                                                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Orchestrator</span>
                                                    <span className="flex items-center gap-2">
                                                        <div className="w-4 h-4 rounded-full bg-brand/20 border border-brand/40" />
                                                        <span className="text-[10px] text-white font-black uppercase tracking-widest">RefactorGhost</span>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {selectedTask.source === 'github' && (
                                            <div className="space-y-3">
                                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">GitHub Sync</h4>
                                                <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-widest hover:bg-purple-500/20 transition-all">
                                                    <ExternalLink className="w-3 h-3" /> View on GitHub #{selectedTask.githubNumber}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 bg-white/[0.02] border-t border-white/5 flex justify-end gap-3 px-8">
                                <button
                                    onClick={() => setSelectedTask(null)}
                                    className="px-6 py-2 text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-colors"
                                >
                                    Dismiss
                                </button>
                                <button className="cosmic-button flex items-center gap-2">
                                    <Shield className="w-3 h-3" /> Commit Changes
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
