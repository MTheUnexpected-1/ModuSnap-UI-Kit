import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { X, Terminal, Trash2, Loader2 } from 'lucide-react';

interface ConsoleModalProps {
    isOpen: boolean;
    onClose: () => void;
}

// In a real implementation this would stream from a React Context or an API endpoint.
// For now, we stub it visually per Phase 9 implementation plan.
export default function ConsoleModal({ isOpen, onClose }: ConsoleModalProps) {
    const [loading, setLoading] = useState(false);
    const [backendUp, setBackendUp] = useState<boolean | null>(null);
    const [comfyLogTail, setComfyLogTail] = useState('');
    const [restartLogTail, setRestartLogTail] = useState('');

    const loadLogs = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/backend/logs?lines=180', { cache: 'no-store' });
            if (!res.ok) throw new Error(`Failed to load logs (${res.status})`);
            const data = await res.json();
            setBackendUp(Boolean(data?.backendUp));
            setComfyLogTail(String(data?.comfyLogTail || ''));
            setRestartLogTail(String(data?.restartLogTail || ''));
        } catch (err) {
            console.error('Failed to load backend logs:', err);
            setBackendUp(false);
            setComfyLogTail('Unable to load backend logs.');
            setRestartLogTail('');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        loadLogs();
        const timer = setInterval(loadLogs, 3000);
        return () => clearInterval(timer);
    }, [isOpen, loadLogs]);

    const combinedLogs = useMemo(() => {
        const primary = comfyLogTail.trim();
        const restart = restartLogTail.trim();
        if (primary && restart) return `${primary}\n\n----- restart log -----\n${restart}`;
        return primary || restart || 'No backend logs available.';
    }, [comfyLogTail, restartLogTail]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050510]/80 backdrop-blur-md p-8">
            <div className="bg-[#0a0f1a]/95 backdrop-blur-3xl border border-emerald-500/30 rounded-3xl w-[800px] h-[60vh] flex flex-col shadow-[0_30px_100px_rgba(16,185,129,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden font-mono">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-emerald-900/30 via-transparent to-transparent border-b border-emerald-500/20 shrink-0">
                    <div className="flex items-center space-x-3">
                        <Terminal className="w-5 h-5 text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                        <h2 className="text-sm font-extrabold text-white tracking-wider uppercase drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]">Modusnap Engine Logs</h2>
                        <span className={`text-[11px] font-medium tracking-wide px-2 py-0.5 rounded-full border ${backendUp ? 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_10px_rgba(16,185,129,0.2)]' : 'text-rose-300 border-rose-500/30 bg-rose-500/10 shadow-[0_0_10px_rgba(244,63,94,0.2)]'}`}>
                            {backendUp ? 'backend: up' : 'backend: down'}
                        </span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={() => {
                                setComfyLogTail('');
                                setRestartLogTail('');
                            }}
                            className="text-gray-400 hover:text-rose-400 transition-all p-2 rounded-full hover:bg-rose-500/10 hover:shadow-[0_0_10px_rgba(244,63,94,0.3)] border border-transparent hover:border-rose-500/30"
                            title="Clear Logs"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="w-px h-6 bg-white/10"></div>
                        <button onClick={onClose} className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-white transition-all bg-black/40 rounded-full hover:bg-emerald-900/60 border border-white/10 hover:border-emerald-500/60 shadow-sm">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Log Viewport */}
                <div className="flex-1 p-6 overflow-y-auto custom-scrollbar text-xs leading-relaxed bg-black/40">
                    {loading ? (
                        <div className="h-full w-full flex items-center justify-center text-emerald-400/70 font-medium">
                            <Loader2 className="w-5 h-5 animate-spin mr-3 text-emerald-400" />
                            Loading backend logs...
                        </div>
                    ) : (
                        <pre className="whitespace-pre-wrap break-words text-emerald-100/90 font-medium">{combinedLogs}</pre>
                    )}
                </div>
            </div>
        </div>
    );
}
