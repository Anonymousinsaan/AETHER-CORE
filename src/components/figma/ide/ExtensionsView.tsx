import { useState } from 'react';
import { Search, Download, Settings, Star, AlertCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Extension {
    id: string;
    name: string;
    description: string;
    publisher: string;
    downloads: string;
    rating: number;
    installed: boolean;
    icon: string;
}

export function ExtensionsView() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState<'installed' | 'recommended'>('installed');

    // Multi-model Agent / Architecture Support built-in natively
    const [extensions, setExtensions] = useState<Extension[]>([
        {
            id: 'vesper-ai',
            name: 'Vesper AI Engine',
            description: 'The core sovereign AI pair programmer for AETHER CORE.',
            publisher: 'Anonymousinsaan',
            downloads: '1.2M',
            rating: 5,
            installed: true,
            icon: '✨'
        },
        {
            id: 'rust-analyzer',
            name: 'rust-analyzer',
            description: 'Language Server Protocol implementation for Rust.',
            publisher: 'rust-lang.org',
            downloads: '5.4M',
            rating: 4.8,
            installed: true,
            icon: '🦀'
        },
        {
            id: 'tauri-vscode',
            name: 'Tauri',
            description: 'Official Tauri extension for VS Code.',
            publisher: 'Tauri',
            downloads: '800K',
            rating: 4.5,
            installed: false,
            icon: '📦'
        },
        {
            id: 'es7-react',
            name: 'ES7+ React/Redux',
            description: 'Extensions for React, React-Native and Redux in JS/TS.',
            publisher: 'dsznajder',
            downloads: '10.1M',
            rating: 4.9,
            installed: true,
            icon: '⚛️'
        }
    ]);

    const toggleInstall = (id: string) => {
        setExtensions(extensions.map(ext =>
            ext.id === id ? { ...ext, installed: !ext.installed } : ext
        ));
    };

    const filteredExtensions = extensions.filter(ext => {
        const matchesSearch = ext.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ext.description.toLowerCase().includes(searchQuery.toLowerCase());

        if (activeTab === 'installed') {
            return matchesSearch && ext.installed;
        } else {
            return matchesSearch && !ext.installed;
        }
    });

    return (
        <div className="flex flex-col h-full bg-space-black border-r border-glass-border w-80 text-sm">
            {/* Header */}
            <div className="p-4 border-b border-glass-border">
                <h2 className="text-[12px] font-black uppercase tracking-[0.2em] text-foreground/80 mb-4">Extensions (VSX)</h2>

                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-hover:text-sovereign-teal transition-colors" />
                    <input
                        type="text"
                        placeholder="Search marketplace..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-space-black border border-glass-border rounded-lg outline-none focus:border-sovereign-purple transition-all text-xs font-mono shadow-inner focus:shadow-glow-purple"
                    />
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-glass-border bg-black/10">
                <button
                    onClick={() => setActiveTab('installed')}
                    className={`flex-1 py-2 text-[10px] font-mono uppercase tracking-wider border-b-2 transition-colors flex items-center justify-center gap-2 ${activeTab === 'installed'
                            ? 'border-sovereign-purple text-foreground'
                            : 'border-transparent text-muted-foreground hover:text-foreground/80'
                        }`}
                >
                    <span>Installed</span>
                    <span className="bg-white/10 px-1.5 py-0.5 rounded text-[8px]">{extensions.filter(e => e.installed).length}</span>
                </button>

                <button
                    onClick={() => setActiveTab('recommended')}
                    className={`flex-1 py-2 text-[10px] font-mono uppercase tracking-wider border-b-2 transition-colors flex items-center justify-center gap-2 ${activeTab === 'recommended'
                            ? 'border-sovereign-purple text-foreground'
                            : 'border-transparent text-muted-foreground hover:text-foreground/80'
                        }`}
                >
                    <span>Recommended</span>
                </button>
            </div>

            {/* Extension List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2">
                <AnimatePresence>
                    {filteredExtensions.map(ext => (
                        <motion.div
                            key={ext.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="p-3 bg-white/5 border border-glass-border rounded-lg hover:border-sovereign-purple/50 transition-colors group"
                        >
                            <div className="flex gap-3">
                                <div className="w-10 h-10 bg-black/40 rounded flex items-center justify-center text-xl shrink-0 border border-glass-border shadow-inner">
                                    {ext.icon}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between">
                                        <h4 className="font-bold text-[12px] truncate text-foreground">{ext.name}</h4>
                                        {ext.installed && <CheckCircle className="w-3.5 h-3.5 text-sovereign-teal shrink-0 mt-0.5" />}
                                    </div>
                                    <p className="text-[10px] text-muted-foreground truncate font-mono mt-0.5">{ext.publisher}</p>

                                    <p className="text-[11px] text-foreground/70 mt-2 line-clamp-2 leading-relaxed">
                                        {ext.description}
                                    </p>

                                    <div className="flex items-center gap-3 mt-3">
                                        <div className="flex items-center gap-1 text-muted-foreground text-[10px] font-mono">
                                            <Download className="w-3 h-3" />
                                            <span>{ext.downloads}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-muted-foreground text-[10px] font-mono">
                                            <Star className="w-3 h-3 text-yellow-500/80" />
                                            <span>{ext.rating}</span>
                                        </div>

                                        <div className="ml-auto">
                                            {ext.installed ? (
                                                <div className="flex items-center gap-2">
                                                    <button className="p-1 text-muted-foreground hover:text-sovereign-teal transition-colors"><Settings className="w-3.5 h-3.5" /></button>
                                                    <button onClick={() => toggleInstall(ext.id)} className="p-1 px-2 border border-glass-border rounded text-[9px] font-mono hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 transition-colors">Disable</button>
                                                </div>
                                            ) : (
                                                <button onClick={() => toggleInstall(ext.id)} className="px-3 py-1 bg-sovereign-purple/20 text-sovereign-purple border border-sovereign-purple/30 rounded text-[9px] font-bold font-mono hover:bg-sovereign-purple/40 hover:text-white transition-all shadow-glow-purple">
                                                    Install
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {filteredExtensions.length === 0 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-32 text-muted-foreground gap-2">
                            <AlertCircle className="w-6 h-6 opacity-50" />
                            <p className="text-[11px] font-mono">No extensions found.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
