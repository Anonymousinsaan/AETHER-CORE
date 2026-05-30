import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
    Shield, 
    Fingerprint, 
    Globe, 
    Mail, 
    Cpu, 
    Lock, 
    Zap,
    ChevronRight,
    Activity
} from "lucide-react";
import SovereignNexus, { NexusIdentity } from "../../lib/identity/SovereignNexus";

interface GenesisAuthProps {
    onManifest: (identity: NexusIdentity) => void;
}

export function GenesisAuth({ onManifest }: GenesisAuthProps) {
    const [step, setStep] = useState(1);
    const [gmail, setGmail] = useState("");
    const [hardwareId, setHardwareId] = useState("");
    const [isScanning, setIsScanning] = useState(false);
    const [identity, setIdentity] = useState<NexusIdentity | null>(null);

    useEffect(() => {
        // Automatically fetch non-user inputs
        SovereignNexus.fetchHardwareId().then(id => setHardwareId(id));
    }, []);

    const handleGenesis = async () => {
        setIsScanning(true);
        // Simulate high-end resonance scan
        setTimeout(() => {
            const newIdentity = SovereignNexus.manifest(gmail, hardwareId);
            setIdentity(newIdentity);
            setIsScanning(false);
            setStep(3);
        }, 3000);
    };

    return (
        <div className="fixed inset-0 z-[500] bg-[#050506] flex items-center justify-center p-6 overflow-hidden">
            {/* Background Grid & FX */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--sovereign-purple)_0%,_transparent_70%)] opacity-10" />
                <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(to right, #1e1e1e 1px, transparent 1px), linear-gradient(to bottom, #1e1e1e 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-2xl glass-surface rounded-[3rem] border border-glass-border p-12 relative overflow-hidden bg-space-black/40"
            >
                <div className="absolute top-0 left-0 w-full h-1 sovereign-gradient opacity-60" />

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div 
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="flex items-center gap-4 mb-2">
                                <div className="p-4 bg-sovereign-teal/10 rounded-2xl border border-sovereign-teal/20 text-sovereign-teal">
                                    <Shield className="w-8 h-8" />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-black font-mono uppercase tracking-[0.3em]">Genesis Protocol</h1>
                                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">Initializing Universal Digital Identity</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <p className="text-xs text-slate-500 uppercase tracking-widest leading-relaxed">
                                    Welcome, <span className="text-white">Ayush01</span>. Initialize your permanent Shadow Web identity by anchoring your primary Gmail.
                                </p>
                                
                                <div className="space-y-4">
                                    <div className="relative">
                                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        <input 
                                            type="email"
                                            placeholder="Enter your Gmail anchor..."
                                            value={gmail}
                                            onChange={(e) => setGmail(e.target.value)}
                                            className="w-full bg-white/5 border border-glass-border rounded-2xl py-5 pl-14 pr-6 text-sm font-mono outline-none focus:border-sovereign-teal/50 transition-all"
                                        />
                                    </div>
                                    <div className="p-5 rounded-2xl bg-white/5 border border-glass-border flex items-center justify-between opacity-60">
                                        <div className="flex items-center gap-4">
                                            <Cpu className="w-5 h-5 text-royal-blue" />
                                            <span className="text-[10px] font-mono uppercase tracking-widest">Auto-Detected HW: {hardwareId}</span>
                                        </div>
                                        <Lock className="w-4 h-4 text-slate-600" />
                                    </div>
                                </div>

                                <button 
                                    onClick={() => setStep(2)}
                                    disabled={!gmail.includes("@")}
                                    className="w-full py-5 sovereign-gradient rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] text-white shadow-2xl disabled:opacity-30 disabled:grayscale transition-all"
                                >
                                    Initialize Handshake
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div 
                            key="step2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center space-y-12 py-12"
                        >
                            <div className="relative">
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className="w-48 h-48 rounded-full border-2 border-dashed border-sovereign-teal/30"
                                />
                                <motion.div 
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-4 rounded-full border border-dashed border-royal-blue/30"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Fingerprint className="w-16 h-16 text-sovereign-teal animate-pulse" />
                                </div>
                            </div>

                            <div className="text-center">
                                <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Manifesting Identity</h3>
                                <div className="flex items-center justify-center gap-2">
                                    <Activity className="w-4 h-4 text-royal-blue animate-bounce" />
                                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Hardware Resonance: STABLE</span>
                                </div>
                            </div>

                            {!isScanning && (
                                <button 
                                    onClick={handleGenesis}
                                    className="px-12 py-4 bg-sovereign-teal/10 border border-sovereign-teal/30 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-sovereign-teal hover:bg-sovereign-teal/20 transition-all"
                                >
                                    Commence Synthesis
                                </button>
                            )}
                        </motion.div>
                    )}

                    {step === 3 && identity && (
                        <motion.div 
                            key="step3"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-10"
                        >
                            <div className="text-center">
                                <div className="w-20 h-20 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Zap className="w-10 h-10 text-emerald-500" />
                                </div>
                                <h2 className="text-xl font-black uppercase tracking-[0.3em]">Manifestation Complete</h2>
                            </div>

                            <div className="glass-surface p-8 rounded-3xl border border-sovereign-teal/30 bg-sovereign-teal/5 space-y-6">
                                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Universal Alias</span>
                                    <span className="text-sm font-black text-white font-mono tracking-widest">{identity.alias}</span>
                                </div>
                                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Sovereign Hash ID</span>
                                    <span className="text-[10px] font-black text-royal-blue font-mono break-all text-right ml-12">{identity.aeId}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Status</span>
                                    <span className="text-[8px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-500 font-bold uppercase tracking-widest">Nexus Valid</span>
                                </div>
                            </div>

                            <button 
                                onClick={() => onManifest(identity)}
                                className="w-full py-5 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] shadow-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-3"
                            >
                                Enter Shadow Mesh <ChevronRight className="w-4 h-4" />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
