import React, { useState } from 'react';
import { MonitorPlay, Network, Plus, Server, Terminal, Wifi } from 'lucide-react';

interface Worker {
    id: string;
    name: string;
    ip: string;
    status: 'online' | 'offline' | 'busy';
    vram: string;
}

export const RemoteDesktopWidget = () => {
    const [workers, setWorkers] = useState<Worker[]>([
        { id: 'w1', name: 'GPU Cluster Alpha', ip: '192.168.1.100', status: 'online', vram: '24GB' },
        { id: 'w2', name: 'Mac Studio Render', ip: '192.168.1.105', status: 'busy', vram: '128GB Unified' },
    ]);

    return (
        <div className="flex flex-col w-full max-w-sm bg-black/80 backdrop-blur-xl border border-sky-500/30 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(14,165,233,0.15)]">
            <div className="px-4 py-3 border-b border-sky-500/20 bg-gradient-to-r from-sky-900/40 to-transparent flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <MonitorPlay className="w-5 h-5 text-sky-400 drop-shadow-[0_0_8px_rgba(14,165,233,0.5)]" />
                    <h3 className="text-white font-bold text-sm tracking-wide">Remote Sync</h3>
                </div>
                <button className="text-gray-400 hover:text-white transition-colors">
                    <Plus className="w-4 h-4" />
                </button>
            </div>

            <div className="p-3 space-y-2">
                {workers.map(worker => (
                    <div key={worker.id} className="group flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-sky-500/10 hover:border-sky-500/30 transition-all cursor-pointer">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <Server className={`w-8 h-8 ${worker.status === 'online' ? 'text-sky-400' : worker.status === 'busy' ? 'text-amber-400' : 'text-gray-600'}`} />
                                <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-black ${worker.status === 'online' ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' : worker.status === 'busy' ? 'bg-amber-500' : 'bg-gray-500'}`} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">{worker.name}</span>
                                <div className="flex items-center gap-2 text-[10px] text-gray-400 font-mono">
                                    <Network className="w-3 h-3" /> {worker.ip}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-end gap-1">
                            <span className="text-[10px] font-bold text-sky-200/50 bg-sky-900/30 px-1.5 py-0.5 rounded uppercase tracking-wider">{worker.vram}</span>
                            <button className="opacity-0 group-hover:opacity-100 transition-opacity text-sky-400 hover:text-white mt-1">
                                <Terminal className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}

                {workers.length === 0 && (
                    <div className="py-6 text-center text-gray-500 text-sm">
                        No remote workers connected.
                    </div>
                )}
            </div>
        </div>
    );
};
