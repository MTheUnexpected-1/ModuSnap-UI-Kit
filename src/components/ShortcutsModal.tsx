import React from 'react';
import { X, Keyboard } from 'lucide-react';

interface ShortcutsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const shortcuts = [
    { key: 'Double Click Canvas', action: 'Open Node Library' },
    { key: 'Right Click Canvas', action: 'Open Context Menu' },
    { key: 'Run Button', action: 'Execute Prompt to ComfyUI Backend' },
    { key: 'Nodes Icon', action: 'Toggle Node Library' },
    { key: 'Models Icon', action: 'Toggle Model Library' },
    { key: 'Console Icon', action: 'View Live Backend Logs' },
];

export default function ShortcutsModal({ isOpen, onClose }: ShortcutsModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050510]/80 backdrop-blur-md p-8">
            <div className="bg-gradient-to-b from-[#0a0f1a]/95 to-[#000000]/95 backdrop-blur-3xl border border-purple-500/30 rounded-3xl w-[640px] max-w-full max-h-[75vh] overflow-hidden shadow-[0_30px_100px_rgba(168,85,247,0.25),inset_0_1px_0_rgba(255,255,255,0.05)]">
                <div className="flex items-center justify-between px-6 py-5 border-b border-purple-500/20 bg-gradient-to-r from-purple-900/30 via-transparent to-transparent">
                    <div className="flex items-center space-x-3">
                        <Keyboard className="w-5 h-5 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                        <h2 className="text-sm font-extrabold text-white tracking-wider uppercase drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">Shortcuts</h2>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-black/40 hover:bg-purple-900/60 border border-white/10 hover:border-purple-500/60 text-gray-400 hover:text-white transition-all flex items-center justify-center">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="p-6 space-y-3 max-h-[calc(75vh-65px)] overflow-y-auto custom-scrollbar bg-black/20">
                    {shortcuts.map((entry) => (
                        <div key={entry.key} className="flex items-center justify-between rounded-2xl border border-white/5 bg-gradient-to-r from-white/[0.02] to-black/40 px-5 py-4 hover:border-purple-500/30 hover:from-purple-500/[0.05] transition-all shadow-sm">
                            <span className="text-purple-200 font-bold tracking-wide drop-shadow-sm">{entry.key}</span>
                            <span className="text-gray-400 text-sm font-medium">{entry.action}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
