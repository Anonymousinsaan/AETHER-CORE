import { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from '@xterm/addon-fit';
import 'xterm/css/xterm.css';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, Maximize2, X, RefreshCw } from 'lucide-react';

export function TerminalView() {
    const terminalRef = useRef<HTMLDivElement>(null);
    const xtermRef = useRef<Terminal | null>(null);
    const fitAddonRef = useRef<FitAddon | null>(null);

    useEffect(() => {
        if (!terminalRef.current) return;

        // Initialize xterm
        const term = new Terminal({
            theme: {
                background: '#050505',
                foreground: '#a3a3a3',
                cursor: '#9d4edd',
                selectionBackground: 'rgba(157, 78, 221, 0.3)',
                black: '#000000',
                red: '#ff5c5c',
                green: '#5cff5c',
                yellow: '#ffff5c',
                blue: '#5c5cff',
                magenta: '#ff5cff',
                cyan: '#5cffff',
                white: '#ffffff',
            },
            fontFamily: '"JetBrains Mono", "SF Mono", Menlo, monospace',
            fontSize: 13,
            cursorBlink: true,
            lineHeight: 1.4,
        });

        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);

        term.open(terminalRef.current);
        fitAddon.fit();

        term.writeln('\x1b[1;35mSovereign IDE Terminal\x1b[0m initialized.');
        term.writeln('Welcome to \x1b[1;36mAETHER CORE\x1b[0m. Type "help" for a list of available commands.');
        term.write('\r\n$ ');

        xtermRef.current = term;
        fitAddonRef.current = fitAddon;

        // Mock terminal interaction
        let currentLine = '';
        term.onData((data) => {
            if (data === '\r') {
                term.write('\r\n');

                switch (currentLine.trim()) {
                    case 'help':
                        term.writeln('Available commands:');
                        term.writeln('  \x1b[32mhelp\x1b[0m     - Show this message');
                        term.writeln('  \x1b[32mclear\x1b[0m    - Clear the terminal');
                        term.writeln('  \x1b[32mstatus\x1b[0m   - Check IDE status');
                        break;
                    case 'clear':
                        term.clear();
                        break;
                    case 'status':
                        term.writeln('AETHER CORE Sovereign IDE v1.0.0');
                        term.writeln('Status: \x1b[32mOnline\x1b[0m / Monaco Editor: \x1b[32mActive\x1b[0m');
                        break;
                    case '':
                        break; // Do nothing on empty enter
                    default:
                        term.writeln(`Command not found: ${currentLine}`);
                }

                term.write('$ ');
                currentLine = '';
            } else if (data === '\x7f') { // Backspace
                if (currentLine.length > 0) {
                    currentLine = currentLine.slice(0, -1);
                    term.write('\b \b');
                }
            } else {
                currentLine += data;
                term.write(data);
            }
        });

        const handleResize = () => {
            fitAddon.fit();
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            term.dispose();
        };
    }, []);

    return (
        <div className="flex flex-col h-full bg-[#050505] border-t border-glass-border">
            <div className="flex items-center justify-between px-4 py-2 bg-space-black/50 border-b border-glass-border">
                <div className="flex items-center gap-2">
                    <TerminalIcon className="w-4 h-4 text-sovereign-purple" />
                    <span className="text-[11px] font-mono tracking-wider text-muted-foreground uppercase">Terminal</span>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
                        <RefreshCw className="w-3 h-3" />
                    </button>
                    <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
                        <Maximize2 className="w-3 h-3" />
                    </button>
                    <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
                        <X className="w-3 h-3" />
                    </button>
                </div>
            </div>
            <div className="flex-1 overflow-hidden p-2" ref={terminalRef} />
        </div>
    );
}
