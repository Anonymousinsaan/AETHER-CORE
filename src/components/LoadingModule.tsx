import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface LoadingModuleProps {
    moduleName?: string;
}

export function LoadingModule({ moduleName = 'Module' }: LoadingModuleProps) {
    return (
        <div className="h-full w-full flex items-center justify-center cosmic-bg">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="cosmic-glass-strong rounded-3xl p-12 flex flex-col items-center gap-6 cosmic-glow"
            >
                <div className="relative">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="w-16 h-16"
                    >
                        <Loader2 className="w-16 h-16 text-purple-400" />
                    </motion.div>
                    <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full animate-pulse" />
                </div>

                <div className="text-center space-y-2">
                    <h3 className="text-lg font-bold text-cosmic-gradient-bright uppercase tracking-wider">
                        Loading {moduleName}
                    </h3>
                    <p className="text-xs text-slate-400 uppercase tracking-widest">
                        Initializing sovereign module...
                    </p>
                </div>

                <div className="flex gap-1.5">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.5, 1, 0.5],
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: i * 0.2,
                            }}
                            className="w-2 h-2 rounded-full bg-purple-400"
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
