import React, { useEffect, useState } from 'react';
import { HardDrive, X, Image as ImageIcon, Loader2, Download } from 'lucide-react';

interface HDDViewProps {
    onClose: () => void;
}

export default function HDDView({ onClose }: HDDViewProps) {
    const [images, setImages] = useState<{ url: string; filename: string }[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await fetch('/api/hdd');
                if (res.ok) {
                    const data = await res.json();
                    setImages(data.images || []);
                }
            } catch (err) {
                console.error("Failed to fetch gallery", err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    return (
        <div className="absolute bottom-6 left-28 right-6 h-56 bg-[#0a0f1a]/95 backdrop-blur-3xl border border-fuchsia-500/30 shadow-[0_-20px_80px_rgba(217,70,239,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] rounded-3xl z-40 flex flex-col transition-all transform duration-500 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-3 border-b border-fuchsia-500/20 bg-gradient-to-r from-fuchsia-900/30 via-transparent to-transparent">
                <h2 className="text-sm font-extrabold text-white flex items-center uppercase tracking-wider drop-shadow-[0_0_10px_rgba(217,70,239,0.5)]">
                    <HardDrive className="w-4 h-4 mr-3 text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                    HDD Gallery View
                </h2>
                <div className="flex items-center space-x-4">
                    <span className="text-[11px] text-fuchsia-200/60 font-medium tracking-wide bg-fuchsia-500/10 px-2 py-0.5 rounded-full border border-fuchsia-500/20">{images.length} Outputs</span>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-black/40 hover:bg-fuchsia-900/60 border border-white/10 hover:border-fuchsia-500/60 text-gray-400 hover:text-white transition-all flex items-center justify-center">
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar p-5 flex items-center space-x-5">
                {loading ? (
                    <div className="w-full flex justify-center items-center text-fuchsia-200/60 text-sm h-full font-medium">
                        <Loader2 className="w-5 h-5 mr-3 animate-spin text-fuchsia-400" />
                        Indexing local drive...
                    </div>
                ) : images.length === 0 ? (
                    <div className="w-full flex flex-col justify-center items-center text-gray-500 text-xs h-full opacity-60 space-y-3">
                        <ImageIcon className="w-10 h-10 opacity-50 text-fuchsia-500/50" />
                        <p className="uppercase tracking-widest font-semibold">No generated outputs found</p>
                    </div>
                ) : (
                    images.map((img, idx) => (
                        <div key={idx} className="relative group flex-shrink-0 h-full aspect-square rounded-2xl overflow-hidden border border-white/5 hover:border-fuchsia-400 cursor-pointer bg-black/50 shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_25px_rgba(217,70,239,0.3)] transition-all">
                            <img
                                src={img.url}
                                alt={img.filename}
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a0f1a]/95 via-[#0a0f1a]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 pt-12">
                                <span className="text-[10px] text-white/90 font-medium truncate w-28 drop-shadow-md">{img.filename}</span>
                                <a href={img.url} download={img.filename} onClick={(e) => e.stopPropagation()} className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/40 hover:text-white transition-all flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.4)]">
                                    <Download className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
