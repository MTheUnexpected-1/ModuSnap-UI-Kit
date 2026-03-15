import React, { useState, useEffect } from 'react';
import { Monitor, Cpu, Box, Zap } from 'lucide-react';

export interface TelemetryData {
    ok: boolean;
    cpu?: { usagePercent: number; tempC?: number };
    memory?: { usagePercent: number; usedMiB?: number; totalMiB?: number };
    disk?: { usagePercent: number; freeBytes?: number; totalBytes?: number };
    gpu?: { usagePercent: number; tempC?: number; memoryUsedMiB?: number; memoryTotalMiB?: number; name?: string };
}

export interface HardwareWidgetProps {
    telemetry: TelemetryData | null;
    config?: {
        showCpu?: boolean;
        showMemory?: boolean;
        showDisk?: boolean;
        showGpu?: boolean;
        showTemperature?: boolean;
    };
    className?: string; // Additional classes for positioning
}

const formatBytes = (bytes: number) => {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let value = bytes;
    let idx = 0;
    while (value >= 1024 && idx < units.length - 1) {
        value /= 1024;
        idx += 1;
    }
    return `${value.toFixed(value >= 100 || idx === 0 ? 0 : 1)} ${units[idx]}`;
};

const clampPercent = (value: unknown) => {
    const num = Number(value);
    if (!Number.isFinite(num)) return 0;
    return Math.max(0, Math.min(100, num));
};

/**
 * A reusable ModuSnap Hardware Profiling Widget.
 * Can be used across all apps to display system performance.
 * Honors Global Theme Provider css variables.
 */
export const HardwareWidget: React.FC<HardwareWidgetProps> = ({ telemetry: initialTelemetry, config, className = '' }) => {
    const [telemetry, setTelemetry] = useState<TelemetryData | null>(initialTelemetry);

    useEffect(() => {
        if (initialTelemetry) {
            setTelemetry(initialTelemetry);
            return;
        }

        const fetchTelemetry = async () => {
            try {
                // Fetch via main gateway proxy
                const res = await fetch('/api/llm/api/hardware/profile');
                if (res.ok) {
                    setTelemetry(await res.json());
                }
            } catch (e) {
                console.error('HardwareWidget: Auto-fetch failed', e);
            }
        };

        fetchTelemetry();
        const interval = setInterval(fetchTelemetry, 5000);
        return () => clearInterval(interval);
    }, [initialTelemetry]);

    if (!telemetry || !telemetry.ok) return null;

    // Destructure config with defaults
    const {
        showCpu = true,
        showMemory = true,
        showDisk = true,
        showGpu = true,
        showTemperature = true,
    } = config || {};

    // We map CSS variables defined by GlobalThemeProvider
    // var(--ms-bg-glass), var(--ms-border), var(--ms-text-secondary), etc.

    return (
        <div
            className={`rounded-3xl border border-ms-border bg-ms-glass backdrop-blur-2xl p-6 shadow-2xl flex flex-col gap-6 ${className} group relative overflow-hidden`}
            style={{
                boxShadow: `0 20px 80px -20px var(--ms-accent-glow), 0 0 1px 1px var(--ms-border)`
            }}
        >
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

            <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-ms-primary to-ms-secondary flex items-center justify-center shadow-lg shadow-ms-primary/20">
                        <Monitor className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-ms-text">Hardware Telemetry</h4>
                        <p className="text-[9px] text-ms-text-secondary font-bold uppercase tracking-widest italic">ModuSnap Real-time OS Profiler</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-black text-emerald-400 uppercase tracking-tighter animate-pulse">
                        SENSORS LNK-01: OK
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 z-10">
                {showCpu && (
                    <div className="rounded-2xl border border-ms-border bg-black/40 p-4 transition-all group-hover:bg-black/60">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-ms-text-secondary mb-3">
                            <span className="flex items-center gap-1.5"><Cpu size={12} className="text-cyan-400" /> CPU Core</span>
                            <span className="text-ms-text font-black">{telemetry.cpu?.usagePercent ?? 0}%</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-2">
                            <div
                                className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.6)] transition-all duration-700 ease-out"
                                style={{ width: `${clampPercent(telemetry.cpu?.usagePercent)}%` }}
                            />
                        </div>
                        {showTemperature && (
                            <div className="text-[9px] font-mono text-ms-text-secondary text-right uppercase tracking-widest">
                                THERMAL: {typeof telemetry.cpu?.tempC === 'number' ? `${telemetry.cpu.tempC}°C` : 'STABLE'}
                            </div>
                        )}
                    </div>
                )}

                {showMemory && (
                    <div className="rounded-2xl border border-ms-border bg-black/40 p-4 transition-all group-hover:bg-black/60">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-ms-text-secondary mb-3">
                            <span className="flex items-center gap-1.5"><Box size={12} className="text-emerald-400" /> Memory</span>
                            <span className="text-ms-text font-black">{telemetry.memory?.usagePercent ?? 0}%</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-2">
                            <div
                                className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.6)] transition-all duration-700 ease-out"
                                style={{ width: `${clampPercent(telemetry.memory?.usagePercent)}%` }}
                            />
                        </div>
                        <div className="text-[9px] font-mono text-ms-text-secondary text-right uppercase tracking-widest">
                            ALLOC: {telemetry.memory?.usedMiB ?? 0}MiB / {telemetry.memory?.totalMiB ?? 0}MiB
                        </div>
                    </div>
                )}

                {showGpu && (
                    <div className="col-span-2 rounded-2xl border border-ms-border bg-black/40 p-4 transition-all group-hover:bg-black/60">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-ms-text-secondary mb-3">
                            <span className="flex items-center gap-1.5"><Zap size={12} className="text-fuchsia-400" /> Neural GPU Accelerants</span>
                            <span className="text-ms-text font-black">{telemetry.gpu?.usagePercent ?? 0}%</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-3">
                            <div
                                className="h-full bg-gradient-to-r from-fuchsia-600 to-fuchsia-400 shadow-[0_0_15px_rgba(192,38,211,0.6)] transition-all duration-700 ease-out"
                                style={{ width: `${clampPercent(telemetry.gpu?.usagePercent)}%` }}
                            />
                        </div>
                        <div className="flex justify-between items-center text-[9px] font-mono text-ms-text-secondary uppercase tracking-widest">
                            <span>VRAM: {telemetry.gpu?.memoryUsedMiB ?? 0} / {telemetry.gpu?.memoryTotalMiB ?? 0} MiB</span>
                            <span>TEMP: {telemetry.gpu?.tempC ?? 0}°C</span>
                        </div>
                    </div>
                )}
            </div>

            {showDisk && telemetry.disk && (
                <div className="z-10 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-[9px] font-mono text-ms-text-secondary uppercase tracking-widest flex justify-between items-center">
                    <span>STORAGE HUB CLUSTER: PRE-READY</span>
                    <span>FREE SPACE: {formatBytes(telemetry.disk.freeBytes || 0)}</span>
                </div>
            )}
        </div>
    );
};
