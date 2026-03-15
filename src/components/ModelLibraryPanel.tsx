import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Folder, FolderPlus, LayoutGrid, List, MoveRight, RefreshCw, Search, X } from 'lucide-react';

type ModelFile = {
  name: string;
  relativePath: string;
  size: number;
  modifiedAt: number;
  rootPath?: string;
  rootLabel?: string;
};

type ModelFolder = {
  name: string;
  relativePath: string;
  rootPath?: string;
  rootLabel?: string;
  files: ModelFile[];
};

interface ModelLibraryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onFoldersChanged?: (folderNames: string[]) => void;
}

export default function ModelLibraryPanel({ isOpen, onClose, onFoldersChanged }: ModelLibraryPanelProps) {
  const [loading, setLoading] = useState(false);
  const [folders, setFolders] = useState<ModelFolder[]>([]);
  const [query, setQuery] = useState('');
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});
  const [newFolderName, setNewFolderName] = useState('');
  const [moveTarget, setMoveTarget] = useState<Record<string, string>>({});
  const [busyFile, setBusyFile] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'preview'>('list');
  const [roots, setRoots] = useState<Array<{ label: string; path: string }>>([]);
  const [activeRootPath, setActiveRootPath] = useState<string>('');

  const load = useCallback(async () => {
    if (!isOpen) return;
    setLoading(true);
    try {
      const res = await fetch('/api/models/catalog', { cache: 'no-store' });
      const data = await res.json();
      const catalogBuckets = (data?.buckets && typeof data.buckets === 'object') ? data.buckets : {};
      const nextRoots = Array.isArray(data?.roots) ? data.roots : [];
      setRoots(nextRoots);
      if (!activeRootPath && nextRoots.length > 0) {
        setActiveRootPath(String(nextRoots[0].path || ''));
      }
      const nextFolders: ModelFolder[] = Object.entries(catalogBuckets).map(([bucketName, filesRaw]: [string, any]) => ({
        name: bucketName,
        relativePath: bucketName,
        files: Array.isArray(filesRaw)
          ? filesRaw
            .filter((entry) => !activeRootPath || String(entry?.rootPath || '') === activeRootPath)
            .map((entry) => ({
              name: String(entry?.name || ''),
              relativePath: String(entry?.relativePath || ''),
              size: Number(entry?.size || 0),
              modifiedAt: Number(entry?.modifiedAt || 0),
              rootPath: String(entry?.rootPath || ''),
              rootLabel: String(entry?.rootLabel || ''),
            }))
          : [],
      })).sort((a, b) => a.name.localeCompare(b.name));
      setFolders(nextFolders);
      onFoldersChanged?.(nextFolders.map((f) => f.name));
    } catch (err) {
      console.error('Failed to load model folders', err);
    } finally {
      setLoading(false);
    }
  }, [isOpen, onFoldersChanged, activeRootPath]);

  useEffect(() => {
    load();
  }, [load]);

  const visibleFolders = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return folders;
    return folders
      .map((folder) => ({
        ...folder,
        files: folder.files.filter((file) => file.name.toLowerCase().includes(q) || file.relativePath.toLowerCase().includes(q)),
      }))
      .filter((folder) => folder.name.toLowerCase().includes(q) || folder.files.length > 0);
  }, [folders, query]);

  const visibleFiles = useMemo(() => {
    return visibleFolders.flatMap((folder) =>
      folder.files.map((file) => ({
        ...file,
        folder: folder.relativePath,
      }))
    );
  }, [visibleFolders]);

  const handleCreateFolder = async () => {
    const folderPath = newFolderName.trim();
    if (!folderPath) return;
    const res = await fetch('/api/models', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'create_folder', folderPath, rootPath: activeRootPath || undefined }),
    });
    if (res.ok) {
      setNewFolderName('');
      await load();
    }
  };

  const moveFile = async (sourceRelativePath: string) => {
    const targetFolder = moveTarget[sourceRelativePath];
    if (!targetFolder) return;
    setBusyFile(sourceRelativePath);
    try {
      const res = await fetch('/api/models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'move_file',
          sourceRelativePath,
          targetFolder,
          sourceRootPath: folders.find((folder) => folder.files.some((file) => file.relativePath === sourceRelativePath))?.files.find((file) => file.relativePath === sourceRelativePath)?.rootPath || activeRootPath || undefined,
          targetRootPath: activeRootPath || undefined,
        }),
      });
      if (res.ok) {
        await load();
      }
    } finally {
      setBusyFile(null);
    }
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    for (const folder of visibleFolders) {
      next[folder.relativePath] = true;
    }
    setOpenFolders(next);
  };

  const collapseAll = () => {
    setOpenFolders({});
  };

  if (!isOpen) return null;

  return (
    <div className="flex flex-col h-[calc(100vh-48px)] bg-[#0a0a0a]/90 backdrop-blur-3xl border border-purple-500/20 rounded-3xl transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-40 absolute left-28 top-6 w-[420px] opacity-100 translate-x-0 shadow-[0_0_60px_rgba(168,85,247,0.2),inset_0_1px_0_rgba(255,255,255,0.05)]">
      <div className="h-16 border-b border-purple-500/20 flex items-center justify-between px-6 shrink-0 bg-gradient-to-r from-purple-900/20 to-transparent">
        <h2 className="text-white font-extrabold tracking-wide drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]">Model Library</h2>
        <div className="flex items-center space-x-2">
          <button onClick={load} className="w-8 h-8 rounded-full flex items-center justify-center bg-black/40 hover:bg-purple-900/60 border border-white/10 hover:border-purple-500/60 text-gray-400 hover:text-white transition-all">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center bg-black/40 hover:bg-purple-900/60 border border-white/10 hover:border-purple-500/60 text-gray-400 hover:text-white transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-3 border-b border-purple-500/10 space-y-2 bg-black/20">
        <div className="relative">
          <Search className="w-4 h-4 absolute text-purple-400/70 left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search models..."
            className="w-full bg-black/40 border border-white/10 rounded-xl py-2 pl-9 pr-3 text-sm text-gray-200 focus:outline-none focus:border-purple-500/60 focus:bg-white/5 transition-all"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="New folder (e.g. checkpoints/custom)"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            className="flex-1 bg-black/40 border border-white/10 rounded-lg py-1.5 px-3 text-xs text-gray-200 focus:outline-none focus:border-purple-500/60"
          />
          <button onClick={handleCreateFolder} className="px-3 py-1.5 rounded-lg bg-cyan-600/20 border border-cyan-500/30 text-cyan-200 text-xs hover:bg-cyan-600/30 hover:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all flex items-center">
            <FolderPlus className="w-3.5 h-3.5 mr-1.5" />
            Create
          </button>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400 font-medium">Showing <span className="text-white">{visibleFiles.length}</span> files</span>
          <div className="flex items-center space-x-1">
            <button onClick={expandAll} className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white transition-colors">Expand</button>
            <button onClick={collapseAll} className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white transition-colors">Collapse</button>
            <div className="flex items-center space-x-1 bg-black/40 border border-white/10 rounded-lg p-1">
              <button onClick={() => setViewMode('list')} className={`px-2 py-1 rounded transition-colors ${viewMode === 'list' ? 'bg-purple-500/20 text-purple-200 shadow-sm' : 'text-gray-400 hover:text-white'}`}>
                <List className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => setViewMode('preview')} className={`px-2 py-1 rounded transition-colors ${viewMode === 'preview' ? 'bg-purple-500/20 text-purple-200 shadow-sm' : 'text-gray-400 hover:text-white'}`}>
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
        {roots.length > 1 && (
          <div className="pt-1">
            <select
              value={activeRootPath}
              onChange={(e) => setActiveRootPath(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-lg py-1.5 px-3 text-xs text-gray-200 focus:outline-none focus:border-purple-500/60"
            >
              {roots.map((root) => (
                <option key={root.path} value={root.path}>{root.label}: {root.path}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
        {viewMode === 'preview' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {visibleFiles.map((file) => (
              <div key={file.relativePath} className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 hover:border-purple-500/30 hover:from-purple-500/[0.08] transition-all p-2 space-y-1">
                <div className="text-xs text-gray-200 truncate font-medium" title={file.relativePath}>{file.name}</div>
                <div className="text-[10px] text-gray-500 truncate">{file.folder}{file.rootPath ? ` • ${file.rootPath}` : ''}</div>
                <div className="text-[10px] text-purple-300/60">{(file.size / (1024 * 1024)).toFixed(2)} MB</div>
              </div>
            ))}
          </div>
        ) : (
          visibleFolders.map((folder) => {
            const isOpenFolder = Boolean(openFolders[folder.relativePath]);
            return (
              <div key={folder.relativePath} className="rounded-xl border border-white/5 bg-black/20 hover:border-purple-500/20 transition-colors">
                <button
                  onClick={() => setOpenFolders((prev) => ({ ...prev, [folder.relativePath]: !prev[folder.relativePath] }))}
                  className="w-full px-3 py-2 flex items-center justify-between hover:bg-white/5 transition-colors rounded-xl"
                >
                  <div className="flex items-center text-left">
                    {isOpenFolder ? <ChevronDown className="w-4 h-4 mr-2 text-purple-400" /> : <ChevronRight className="w-4 h-4 mr-2 text-gray-500" />}
                    <Folder className="w-4 h-4 mr-2 text-cyan-400" />
                    <span className="text-gray-100 text-sm font-medium">{folder.name}</span>
                  </div>
                  <span className="text-[11px] text-purple-300/50 font-mono py-0.5 px-2 rounded-full bg-purple-500/10">{folder.files.length}</span>
                </button>

                {isOpenFolder && (
                  <div className="px-3 pb-3 space-y-2">
                    {folder.files.length === 0 ? (
                      <div className="text-xs text-gray-500 py-2">No model files</div>
                    ) : (
                      folder.files.map((file) => (
                        <div key={file.relativePath} className="rounded-lg border border-white/5 bg-black/30 p-2">
                          <div className="text-xs text-gray-200 truncate" title={file.relativePath}>
                            {file.name}
                          </div>
                          <div className="text-[10px] text-gray-500 truncate" title={file.relativePath}>
                            {file.relativePath}
                          </div>
                          <div className="mt-1 flex items-center space-x-2">
                            <select
                              value={moveTarget[file.relativePath] || ''}
                              onChange={(e) => setMoveTarget((prev) => ({ ...prev, [file.relativePath]: e.target.value }))}
                              className="flex-1 bg-[#131313] border border-white/10 rounded-md text-[11px] px-2 py-1 text-gray-200"
                            >
                              <option value="">Move to...</option>
                              {folders.filter((f) => f.relativePath !== folder.relativePath).map((f) => (
                                <option key={f.relativePath} value={f.relativePath}>{f.relativePath}</option>
                              ))}
                            </select>
                            <button
                              onClick={() => moveFile(file.relativePath)}
                              disabled={!moveTarget[file.relativePath] || busyFile === file.relativePath}
                              className="px-2 py-1 rounded-md border border-white/10 text-[11px] text-gray-200 hover:bg-white/10 disabled:opacity-40 flex items-center"
                            >
                              <MoveRight className="w-3 h-3 mr-1" />
                              Move
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
