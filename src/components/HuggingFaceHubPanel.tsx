import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Download, Loader2, RefreshCw, Search, X } from 'lucide-react';

type HFItem = {
  id: string;
  likes: number;
  downloads: number;
  files: string[];
  pipelineTag: string;
  url: string;
  tags?: string[];
  previewImage?: string;
};

interface HuggingFaceHubPanelProps {
  isOpen: boolean;
  onClose: () => void;
  modelFolders: string[];
  onDownloadComplete?: () => void;
}

export default function HuggingFaceHubPanel({ isOpen, onClose, modelFolders, onDownloadComplete }: HuggingFaceHubPanelProps) {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<HFItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [chosenFiles, setChosenFiles] = useState<Record<string, string>>({});
  const [busyModelId, setBusyModelId] = useState<string | null>(null);
  const [nextCursor, setNextCursor] = useState('');
  const [loadingMore, setLoadingMore] = useState(false);
  const [fetchError, setFetchError] = useState('');

  const fetchItems = useCallback(async (cursor?: string) => {
    if (!isOpen) return;
    if (cursor) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }
    try {
      const cursorQuery = cursor ? `&cursor=${encodeURIComponent(cursor)}` : '';
      const res = await fetch(`/api/models/huggingface?q=${encodeURIComponent(query)}&limit=60${cursorQuery}`, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) {
        setFetchError(String(data?.error || `Hugging Face fetch failed (${res.status})`));
        if (!cursor) {
          setItems([]);
          setNextCursor('');
        }
        return;
      }
      setFetchError('');
      const next = Array.isArray(data?.items) ? data.items : [];
      setItems((prev) => (cursor ? [...prev, ...next] : next));
      setNextCursor(String(data?.nextCursor || ''));
      setChosenFiles((prev) => {
        const updated = { ...prev };
        for (const item of next) {
          if (!updated[item.id]) {
            const firstWeight = item.files.find((filename: string) => /\.(safetensors|ckpt|pt|pth|bin|onnx)$/i.test(filename));
            if (firstWeight) updated[item.id] = firstWeight;
          }
        }
        return updated;
      });
    } finally {
      if (cursor) {
        setLoadingMore(false);
      } else {
        setLoading(false);
      }
    }
  }, [isOpen, query]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  useEffect(() => {
    const onSettingsUpdated = () => {
      fetchItems();
    };
    window.addEventListener('modusnap-settings-updated', onSettingsUpdated);
    return () => window.removeEventListener('modusnap-settings-updated', onSettingsUpdated);
  }, [fetchItems]);

  const folders = useMemo(() => (modelFolders.length > 0 ? modelFolders : ['checkpoints', 'loras', 'vae']), [modelFolders]);

  const inferTargetFolder = useCallback((item: HFItem, filename: string) => {
    const combined = `${filename} ${item.pipelineTag || ''} ${(item.tags || []).join(' ')}`.toLowerCase();
    if (combined.includes('lora')) return 'loras';
    if (combined.includes('controlnet')) return 'controlnet';
    if (combined.includes('vae')) return 'vae';
    if (combined.includes('clip') && combined.includes('vision')) return 'clip_vision';
    if (combined.includes('embedding') || combined.includes('textual inversion')) return 'embeddings';
    if (combined.includes('upscale')) return 'upscale_models';
    if (/\.(safetensors|ckpt|pt|pth)$/i.test(filename)) return 'checkpoints';
    if (/onnx/i.test(filename)) return 'onnx';
    return 'checkpoints';
  }, []);

  const install = async (item: HFItem) => {
    const filename = chosenFiles[item.id];
    if (!filename) return;
    const targetFolder = inferTargetFolder(item, filename);
    const finalFolder = folders.includes(targetFolder) ? targetFolder : 'checkpoints';
    setBusyModelId(item.id);
    try {
      const res = await fetch('/api/models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'download_hf',
          repoId: item.id,
          filename,
          targetFolder: finalFolder,
          pipelineTag: item.pipelineTag || '',
          tags: item.tags || [],
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || 'Download failed');
      }
      onDownloadComplete?.();
    } catch (err) {
      console.error('HF install failed', err);
    } finally {
      setBusyModelId(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="flex flex-col h-[calc(100vh-48px)] bg-[#0a0a0a]/90 backdrop-blur-3xl border border-cyan-500/20 rounded-3xl transition-all duration-500 z-40 absolute left-28 top-6 w-[520px] opacity-100 translate-x-0 shadow-[0_0_60px_rgba(6,182,212,0.2),inset_0_1px_0_rgba(255,255,255,0.05)]">
      <div className="h-16 border-b border-cyan-500/20 flex items-center justify-between px-6 shrink-0 bg-gradient-to-r from-cyan-900/20 to-transparent">
        <h2 className="text-white font-extrabold tracking-wide drop-shadow-[0_0_10px_rgba(6,182,212,0.4)]">Hugging Face Hub</h2>
        <div className="flex items-center space-x-2">
          <button onClick={() => fetchItems()} className="w-8 h-8 rounded-full flex items-center justify-center bg-black/40 hover:bg-cyan-900/60 border border-white/10 hover:border-cyan-500/60 text-gray-400 hover:text-white transition-all">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center bg-black/40 hover:bg-cyan-900/60 border border-white/10 hover:border-cyan-500/60 text-gray-400 hover:text-white transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-3 border-b border-cyan-500/10 space-y-2 bg-black/20">
        <div className="relative">
          <Search className="w-4 h-4 absolute text-cyan-400/70 left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Hugging Face models..."
            className="w-full bg-black/40 border border-white/10 rounded-xl py-2 pl-9 pr-3 text-sm text-gray-200 focus:outline-none focus:border-cyan-500/60 focus:bg-white/5 transition-all"
          />
        </div>
        <div className="text-[11px] text-gray-400/80 font-medium">List view only (HF-style): install folder is inferred automatically from model/file type.</div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 custom-scrollbar space-y-2">
        {loading ? (
          <div className="h-full flex items-center justify-center text-gray-400 text-sm">
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
            Loading models...
          </div>
        ) : (
          <>
            {items.map((item) => (
              <div key={item.id} className="rounded-xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-black/40 hover:border-cyan-500/30 hover:from-cyan-500/[0.08] transition-all p-3 space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-16 h-16 rounded-xl bg-black/50 border border-white/10 overflow-hidden shrink-0 shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                    {item.previewImage ? (
                      <img src={item.previewImage} alt={item.id} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[11px] font-bold text-cyan-500/50 uppercase tracking-widest">HF</div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-sm font-semibold text-cyan-300 truncate">{item.id}</div>
                      <span className="text-[10px] text-cyan-200/60 font-mono shrink-0 bg-cyan-900/20 px-1.5 py-0.5 rounded border border-cyan-500/20">{item.downloads} dl</span>
                    </div>
                    <div className="text-[11px] text-gray-400 truncate mt-1">{item.pipelineTag || 'no pipeline tag'} • <span className="text-pink-400/80 p-0.5 rounded">{item.likes} likes</span></div>
                  </div>
                </div>
                <select
                  value={chosenFiles[item.id] || ''}
                  onChange={(e) => setChosenFiles((prev) => ({ ...prev, [item.id]: e.target.value }))}
                  className="w-full bg-black/40 border border-white/10 rounded-lg text-xs px-2 py-1.5 text-gray-200 focus:outline-none focus:border-cyan-500/50"
                >
                  <option value="">Select file...</option>
                  {item.files.map((file) => (
                    <option key={file} value={file}>{file}</option>
                  ))}
                </select>
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => install(item)}
                    disabled={!chosenFiles[item.id] || busyModelId === item.id}
                    className="flex-1 py-1.5 rounded-lg font-semibold bg-cyan-600/20 border border-cyan-500/30 text-cyan-200 text-xs hover:bg-cyan-600/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] disabled:opacity-40 transition-all flex items-center justify-center"
                  >
                    {busyModelId === item.id ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <Download className="w-3.5 h-3.5 mr-1.5" />}
                    Download & Install
                  </button>
                </div>
                {chosenFiles[item.id] && (
                  <div className="text-[10px] text-gray-500 font-medium">
                    Auto target folder: <span className="text-cyan-400/70 py-0.5 px-1 bg-cyan-900/10 rounded">{inferTargetFolder(item, chosenFiles[item.id] || '')}</span>
                  </div>
                )}
              </div>
            ))}
            {fetchError && (
              <div className="mt-2 rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-200 text-xs px-3 py-2 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                {fetchError}
              </div>
            )}
            {nextCursor && (
              <button
                onClick={() => fetchItems(nextCursor)}
                disabled={loadingMore}
                className="mt-3 px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-gray-200 text-xs hover:bg-white/10 disabled:opacity-40"
              >
                {loadingMore ? 'Loading more...' : 'Load more'}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
