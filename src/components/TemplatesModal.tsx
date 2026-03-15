import React, { useEffect, useMemo, useState } from 'react';
import { Download, Filter, Loader2, Search, Sparkles, Star, X, Image, Video, Headphones, Box, MessageSquare, Puzzle, TrendingUp, Briefcase, Wrench, BookOpen } from 'lucide-react';

interface TemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoadWorkflow?: (workflow: any) => void;
}

type TemplateItem = {
  id: string;
  title: string;
  source: 'local' | 'civitai' | 'huggingface' | 'registry';
  type?: string;
  creator?: string;
  image?: string;
  modelPage?: string;
  downloadUrl?: string;
  filename?: string;
  pipelineTag?: string;
  localKind?: 'comfyui-default' | 'local-pack';
  files?: string[];
  description?: string;
  tags?: string[];
  category?: string;
  categoryType?: string;
  workflowUrl?: string;
  registryName?: string;
};

type TabKey = 'all' | 'popular' | 'use-cases' | 'utility' | 'getting-started' | 'image' | 'video' | 'audio' | '3d-model' | 'llm' | 'partner-nodes' | 'local' | 'civitai' | 'huggingface';
type SourceFilterKey = 'all' | 'default' | 'local' | 'civitai' | 'huggingface';

function mergeUniqueTemplates(current: TemplateItem[], incoming: TemplateItem[]) {
  const map = new Map<string, TemplateItem>();
  [...current, ...incoming].forEach((item) => {
    map.set(`${item.source}:${item.id}`, item);
  });
  return Array.from(map.values());
}

export default function TemplatesModal({ isOpen, onClose, onLoadWorkflow }: TemplatesModalProps) {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [localTemplates, setLocalTemplates] = useState<TemplateItem[]>([]);
  const [registryTemplates, setRegistryTemplates] = useState<TemplateItem[]>([]);
  const [civitaiTemplates, setCivitaiTemplates] = useState<TemplateItem[]>([]);
  const [hfTemplates, setHfTemplates] = useState<TemplateItem[]>([]);
  const [sourceFilter, setSourceFilter] = useState<SourceFilterKey>('all');
  const [installingId, setInstallingId] = useState<string | null>(null);
  const [localSource, setLocalSource] = useState('');
  const [fetchErrors, setFetchErrors] = useState<{ local?: string; civitai?: string; huggingface?: string }>({});
  const [refreshTick, setRefreshTick] = useState(0);
  const [civitaiPage, setCivitaiPage] = useState(1);
  const [civitaiHasMore, setCivitaiHasMore] = useState(true);
  const [hfCursor, setHfCursor] = useState('');
  const [hfHasMore, setHfHasMore] = useState(true);

  const sourceFilterLabel = sourceFilter === 'all'
    ? 'Source Filter'
    : sourceFilter === 'default'
      ? 'ComfyUI Default'
      : sourceFilter === 'local'
        ? 'Local'
        : sourceFilter === 'civitai'
          ? 'Civitai'
          : 'Hugging Face';

  useEffect(() => {
    if (!isOpen) return;
    const load = async () => {
      setLoading(true);
      try {
        const q = encodeURIComponent(search || '');
        const [localRes, registryRes, civitaiRes, hfRes] = await Promise.all([
          fetch('/api/templates/local', { cache: 'no-store' }),
          fetch('/api/templates/registry', { cache: 'no-store' }),
          fetch(`/api/templates/civitai?q=${q}&limit=24&page=1`, { cache: 'no-store' }),
          fetch(`/api/templates/huggingface?q=${q}&limit=24`, { cache: 'no-store' }),
        ]);

        const [localData, registryData, civitaiData, hfData] = await Promise.all([
          localRes.json().catch(() => ({})),
          registryRes.json().catch(() => ({})),
          civitaiRes.json().catch(() => ({})),
          hfRes.json().catch(() => ({})),
        ]);

        setLocalTemplates(Array.isArray(localData?.items) ? localData.items : []);
        setRegistryTemplates(Array.isArray(registryData?.items) ? registryData.items : []);
        setCivitaiTemplates(Array.isArray(civitaiData?.items) ? civitaiData.items : []);
        setHfTemplates(Array.isArray(hfData?.items) ? hfData.items : []);
        setCivitaiPage(1);
        setCivitaiHasMore(Boolean(civitaiData?.metadata?.nextPage));
        setHfCursor(String(hfData?.nextCursor || ''));
        setHfHasMore(Boolean(hfData?.nextCursor));
        setLocalSource(String(localData?.source || ''));
        setFetchErrors({
          local: localRes.ok ? '' : String(localData?.error || 'Local template fetch failed'),
          civitai: civitaiRes.ok ? '' : String(civitaiData?.error || 'Civitai fetch failed'),
          huggingface: hfRes.ok ? '' : String(hfData?.error || 'Hugging Face fetch failed'),
        });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isOpen, search, refreshTick]);

  useEffect(() => {
    if (!isOpen) return;
    const onSettingsUpdated = () => setRefreshTick((n) => n + 1);
    window.addEventListener('modusnap-settings-updated', onSettingsUpdated);
    return () => window.removeEventListener('modusnap-settings-updated', onSettingsUpdated);
  }, [isOpen]);

  const allTemplates = useMemo(
    () => [...registryTemplates, ...localTemplates, ...civitaiTemplates, ...hfTemplates],
    [registryTemplates, localTemplates, civitaiTemplates, hfTemplates]
  );

  const templates = useMemo(() => {
    let bucket =
      activeTab === 'local'
        ? localTemplates
        : activeTab === 'civitai'
          ? civitaiTemplates
          : activeTab === 'huggingface'
            ? hfTemplates
            : allTemplates;

    if (sourceFilter !== 'all') {
      bucket = bucket.filter((item) => {
        if (sourceFilter === 'default') return item.source === 'local' && item.localKind === 'comfyui-default';
        if (sourceFilter === 'local') return item.source === 'local';
        if (sourceFilter === 'civitai') return item.source === 'civitai';
        return item.source === 'huggingface';
      });
    }

    // Map sidebar tabs to registry categories from 8188's index.json
    const categoryTabMap: Record<string, string> = {
      'use-cases': 'Use Cases',
      'utility': 'Utility',
      'getting-started': 'Getting Started',
      'image': 'Image',
      'video': 'Video',
      'audio': 'Audio',
      '3d-model': '3D Model',
      'llm': 'LLM',
    };

    const registryCategory = categoryTabMap[activeTab];
    if (registryCategory) {
      // Show registry templates from this exact category + matching local/external templates
      bucket = bucket.filter(t => {
        if (t.source === 'registry') return t.category === registryCategory;
        // For non-registry, try to match on tags/type
        const tTags = (t.tags || []).map(tg => tg.toLowerCase());
        const kind = (t.type || t.pipelineTag || '').toLowerCase();
        return tTags.some(tg => tg.includes(registryCategory.toLowerCase())) || kind.includes(registryCategory.toLowerCase());
      });
    } else if (activeTab === 'popular') {
      // Show all templates, registry first (sorted by usage in the route)
      bucket = [...bucket].sort((a, b) => {
        if (a.source === 'registry' && b.source !== 'registry') return -1;
        if (a.source !== 'registry' && b.source === 'registry') return 1;
        return 0;
      });
    } else if (activeTab === 'partner-nodes') {
      bucket = bucket.filter(t => (t.tags || []).some(tg => tg.toLowerCase().includes('partner')));
    }

    const q = search.trim().toLowerCase();
    if (!q) return bucket;
    return bucket.filter((template) => {
      const titleMatch = template.title.toLowerCase().includes(q);
      const descMatch = (template.description || '').toLowerCase().includes(q);
      const tagMatch = (template.tags || []).some(t => t.toLowerCase().includes(q));
      return titleMatch || descMatch || tagMatch;
    });
  }, [activeTab, allTemplates, civitaiTemplates, hfTemplates, localTemplates, registryTemplates, search, sourceFilter]);

  const loadMoreTemplates = async () => {
    if (loadingMore) return;
    setLoadingMore(true);
    try {
      const q = encodeURIComponent(search || '');

      if ((activeTab === 'civitai' || activeTab === 'all') && civitaiHasMore) {
        const nextPage = civitaiPage + 1;
        const civitaiRes = await fetch(`/api/templates/civitai?q=${q}&limit=24&page=${nextPage}`, { cache: 'no-store' });
        const civitaiData = await civitaiRes.json().catch(() => ({}));
        if (civitaiRes.ok) {
          const nextItems = Array.isArray(civitaiData?.items) ? civitaiData.items : [];
          setCivitaiTemplates((prev) => mergeUniqueTemplates(prev, nextItems));
          setCivitaiPage(nextPage);
          setCivitaiHasMore(Boolean(civitaiData?.metadata?.nextPage));
        }
      }

      if ((activeTab === 'huggingface' || activeTab === 'all') && hfHasMore) {
        const hfRes = await fetch(`/api/templates/huggingface?q=${q}&limit=24&cursor=${encodeURIComponent(hfCursor || '')}`, { cache: 'no-store' });
        const hfData = await hfRes.json().catch(() => ({}));
        if (hfRes.ok) {
          const nextItems = Array.isArray(hfData?.items) ? hfData.items : [];
          setHfTemplates((prev) => mergeUniqueTemplates(prev, nextItems));
          setHfCursor(String(hfData?.nextCursor || ''));
          setHfHasMore(Boolean(hfData?.nextCursor));
        }
      }
    } finally {
      setLoadingMore(false);
    }
  };

  const canLoadMore =
    (activeTab === 'civitai' && civitaiHasMore) ||
    (activeTab === 'huggingface' && hfHasMore) ||
    (activeTab === 'all' && (civitaiHasMore || hfHasMore));

  if (!isOpen) return null;

  const renderSourceBadge = (source: TemplateItem['source']) => {
    if (source === 'local') return <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">Local</span>;
    if (source === 'civitai') return <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Civitai</span>;
    return <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">Hugging Face</span>;
  };

  const installTemplateAsset = async (template: TemplateItem) => {
    try {
      setInstallingId(`${template.source}:${template.id}`);
      if (template.source === 'civitai' && template.downloadUrl && template.filename) {
        await fetch('/api/models', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'download_url',
            url: template.downloadUrl,
            filename: template.filename,
            targetFolder: '',
            pipelineTag: template.type || '',
          }),
        });
      } else if (template.source === 'huggingface' && template.files && template.files.length > 0) {
        const firstFile = template.files.find((f) => /\.(safetensors|ckpt|pt|pth|bin|onnx)$/i.test(f)) || template.files[0];
        await fetch('/api/models', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'download_hf',
            repoId: template.id,
            filename: firstFile,
            targetFolder: '',
            pipelineTag: template.pipelineTag || '',
          }),
        });
      }
    } finally {
      setInstallingId(null);
    }
  };

  const loadTemplateWorkflow = async (template: TemplateItem) => {
    if (template.source !== 'local' && template.source !== 'registry') return;
    try {
      setInstallingId(`loading:${template.source}:${template.id}`);
      let res: Response;
      if (template.source === 'registry' && template.workflowUrl) {
        res = await fetch(template.workflowUrl, { cache: 'no-store' });
      } else {
        const parts = template.id.split('::');
        const pack = parts[0] || '';
        const templateName = parts[1] || '';
        res = await fetch(
          `/api/templates/local/workflow?pack=${encodeURIComponent(pack)}&template=${encodeURIComponent(templateName)}`,
          { cache: 'no-store' }
        );
      }
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok && data?.workflow) {
        onLoadWorkflow?.(data.workflow);
        onClose();
      } else {
        setFetchErrors((prev) => ({ ...prev, local: data?.error || 'Failed to load template workflow' }));
      }
    } catch (err: any) {
      setFetchErrors((prev) => ({ ...prev, local: err?.message || 'Failed to load template workflow' }));
    } finally {
      setInstallingId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050510]/80 backdrop-blur-md p-8">
      <div className="bg-gradient-to-b from-[#0a0f1a]/95 to-[#000000]/95 backdrop-blur-3xl border border-purple-500/30 rounded-3xl w-full max-w-7xl h-[85vh] flex overflow-hidden shadow-[0_30px_100px_rgba(168,85,247,0.25),inset_0_1px_0_rgba(255,255,255,0.05)]">
        {/* ── Sidebar matching 8188 template categories ── */}
        <div className="w-64 bg-black/40 border-r border-purple-500/20 flex flex-col p-5 overflow-y-auto custom-scrollbar">
          <h2 className="text-xl font-extrabold tracking-wide text-white mb-5 flex items-center gap-2 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]">
            <Sparkles className="w-5 h-5 text-purple-400" />
            Templates
          </h2>
          {/* Main categories */}
          <div className="space-y-1 mb-4">
            {[
              { id: 'all' as TabKey, label: 'All Templates', icon: Star },
              { id: 'popular' as TabKey, label: 'Popular', icon: TrendingUp },
              { id: 'use-cases' as TabKey, label: 'Use Cases', icon: Briefcase },
              { id: 'utility' as TabKey, label: 'Utility', icon: Wrench },
              { id: 'getting-started' as TabKey, label: 'Getting Started', icon: BookOpen },
            ].map(cat => {
              const Icon = cat.icon;
              return (
                <button key={cat.id} onClick={() => setActiveTab(cat.id)} className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all gap-2.5 ${activeTab === cat.id ? 'bg-purple-600/20 text-white border border-purple-500/40' : 'border border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                  }`}>
                  <Icon className={`w-4 h-4 ${activeTab === cat.id ? 'text-purple-400' : 'text-gray-500'}`} />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Generation Type section */}
          <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2 px-1">Generation Type</div>
          <div className="space-y-1 mb-4">
            {[
              { id: 'image' as TabKey, label: 'Image', icon: Image },
              { id: 'video' as TabKey, label: 'Video', icon: Video },
              { id: 'audio' as TabKey, label: 'Audio', icon: Headphones },
              { id: '3d-model' as TabKey, label: '3D Model', icon: Box },
              { id: 'llm' as TabKey, label: 'LLM', icon: MessageSquare },
              { id: 'partner-nodes' as TabKey, label: 'Partner Nodes', icon: Puzzle },
            ].map(cat => {
              const Icon = cat.icon;
              return (
                <button key={cat.id} onClick={() => setActiveTab(cat.id)} className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all gap-2.5 ${activeTab === cat.id ? 'bg-purple-600/20 text-white border border-purple-500/40' : 'border border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                  }`}>
                  <Icon className={`w-4 h-4 ${activeTab === cat.id ? 'text-purple-400' : 'text-gray-500'}`} />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Sources section - ModuSnap exclusive */}
          <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2 px-1">Sources</div>
          <div className="space-y-1">
            {[
              { id: 'local' as TabKey, label: 'Local' },
              { id: 'civitai' as TabKey, label: 'Civitai' },
              { id: 'huggingface' as TabKey, label: 'Hugging Face' },
            ].map(cat => (
              <button key={cat.id} onClick={() => setActiveTab(cat.id)} className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === cat.id ? 'bg-cyan-600/20 text-white border border-cyan-500/40' : 'border border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                }`}>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-transparent overflow-hidden">
          <div className="px-6 py-4 flex items-center justify-between border-b border-purple-500/10 bg-gradient-to-r from-purple-900/10 via-transparent to-transparent">
            <div className="relative w-80 flex">
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-sm text-gray-200 focus:outline-none focus:border-purple-500/60 focus:bg-white/5 transition-all shadow-inner"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Search className="w-4 h-4 absolute text-purple-400/70 left-4 top-1/2 transform -translate-y-1/2" />
            </div>

            <div className="flex items-center space-x-2">
              {/* Filter dropdowns matching 8188 */}
              <select className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-300 cursor-pointer hover:border-purple-500/40 transition-all">
                <option>Model Filter</option>
              </select>
              <select className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-300 cursor-pointer hover:border-purple-500/40 transition-all">
                <option>Tasks</option>
              </select>
              <select className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-300 cursor-pointer hover:border-purple-500/40 transition-all">
                <option>Runs on</option>
              </select>
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as SourceFilterKey)}
                className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-300 cursor-pointer hover:border-purple-500/40 transition-all"
              >
                <option value="all">Default</option>
                <option value="default">ComfyUI Default</option>
                <option value="local">Local</option>
                <option value="civitai">Civitai</option>
                <option value="huggingface">Hugging Face</option>
              </select>
              <button onClick={onClose} className="w-9 h-9 flex items-center justify-center bg-black/40 hover:bg-rose-500/20 hover:border-rose-500/40 hover:text-rose-400 rounded-lg text-gray-400 transition-all border border-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="px-6 py-4 pb-2">
            <h1 className="text-2xl font-extrabold text-white tracking-tight drop-shadow-sm">
              {activeTab === 'all' ? 'All Templates' : activeTab === 'popular' ? 'Popular' : activeTab === 'use-cases' ? 'Use Cases' : activeTab === 'utility' ? 'Utility' : activeTab === 'getting-started' ? 'Getting Started' : activeTab === 'image' ? 'Image' : activeTab === 'video' ? 'Video' : activeTab === 'audio' ? 'Audio' : activeTab === '3d-model' ? '3D Model' : activeTab === 'llm' ? 'LLM' : activeTab === 'partner-nodes' ? 'Partner Nodes' : activeTab === 'local' ? 'Local' : activeTab === 'civitai' ? 'Civitai' : 'Hugging Face'}
            </h1>
          </div>
          {(fetchErrors.local || fetchErrors.civitai || fetchErrors.huggingface) && (
            <div className="mx-8 mb-4 rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-200 text-xs px-4 py-3 space-y-1">
              {fetchErrors.local ? <div>Local: {fetchErrors.local}</div> : null}
              {fetchErrors.civitai ? <div>Civitai: {fetchErrors.civitai}</div> : null}
              {fetchErrors.huggingface ? <div>Hugging Face: {fetchErrors.huggingface}</div> : null}
            </div>
          )}
          {sourceFilter === 'default' && localSource && (
            <div className="mx-8 mb-4 text-xs text-gray-500">ComfyUI default source: {localSource}</div>
          )}

          <div className="flex-1 overflow-y-auto px-8 pb-8 custom-scrollbar">
            {loading ? (
              <div className="h-full w-full flex items-center justify-center text-purple-300/80 font-medium">
                <Loader2 className="w-6 h-6 animate-spin mr-3 text-purple-400" />
                Loading templates...
              </div>
            ) : templates.length === 0 ? (
              <div className="h-full w-full flex flex-col items-center justify-center text-gray-500 font-medium space-y-4">
                <Sparkles className="w-12 h-12 text-gray-600/50" />
                <span>No templates found.</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {templates.map((template) => (
                  <div key={`${template.source}:${template.id}`}
                    onClick={() => (template.source === 'local' || template.source === 'registry') ? loadTemplateWorkflow(template) : undefined}
                    className={`group relative rounded-2xl overflow-hidden bg-gradient-to-b from-white/[0.03] to-black/40 border border-white/5 hover:border-purple-500/40 hover:from-purple-500/[0.05] transition-all h-72 flex flex-col shadow-[0_5px_15px_rgba(0,0,0,0.5)] hover:shadow-[0_10px_30px_rgba(168,85,247,0.2)] ${(template.source === 'local' || template.source === 'registry') ? 'cursor-pointer' : ''}`}>
                    <div className="flex-1 overflow-hidden relative border-b border-white/5 group-hover:border-purple-500/30 transition-colors">
                      {template.image ? (
                        <img src={template.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" alt={template.title} />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#15151a] to-[#0a0a0c] flex items-center justify-center group-hover:from-purple-900/10 group-hover:to-fuchsia-900/10 transition-colors">
                          <Sparkles className="w-10 h-10 text-purple-500/30 group-hover:text-purple-400/60 transition-colors" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                      <div className="absolute bottom-3 right-3 flex space-x-1.5">
                        {renderSourceBadge(template.source)}
                        {template.type ? <span className="text-[10px] px-2 py-0.5 rounded font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30">{template.type}</span> : null}
                      </div>
                    </div>

                    <div className="p-4 bg-transparent relative z-10 flex flex-col justify-between h-28">
                      <h3 className="text-sm font-bold text-gray-200 line-clamp-2 group-hover:text-purple-300 transition-colors drop-shadow-sm">{template.title}</h3>
                      {template.description && <p className="text-[10px] text-gray-400 line-clamp-2 mt-1">{template.description}</p>}
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[11px] font-medium text-purple-300/50 truncate w-32">{template.creator || (template.tags || [])[0] || template.pipelineTag || 'template'}</span>
                        {(template.source === 'local' || template.source === 'registry') ? (
                          installingId === `loading:${template.source}:${template.id}` ? (
                            <span className="text-[11px] font-bold text-purple-300/80 bg-purple-900/20 px-2 py-0.5 rounded border border-purple-500/20 inline-flex items-center gap-1">
                              <Loader2 className="w-3 h-3 animate-spin" /> Loading...
                            </span>
                          ) : (
                            <span className="text-[11px] font-bold text-cyan-400/80 bg-cyan-900/20 px-2 py-0.5 rounded border border-cyan-500/20">Click to Load</span>
                          )
                        ) : (
                          <button
                            onClick={() => installTemplateAsset(template)}
                            disabled={installingId === `${template.source}:${template.id}`}
                            className="px-3 py-1.5 rounded-lg font-semibold bg-purple-600/20 border border-purple-500/40 text-xs text-purple-200 hover:bg-purple-500/30 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] disabled:opacity-50 flex items-center transition-all disabled:shadow-none"
                          >
                            {installingId === `${template.source}:${template.id}` ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
                            ) : (
                              <Download className="w-3.5 h-3.5 mr-1.5" />
                            )}
                            Install
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {canLoadMore && !loading && (
              <div className="pt-6 flex justify-center">
                <button
                  onClick={loadMoreTemplates}
                  disabled={loadingMore}
                  className="px-5 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm text-gray-200 disabled:opacity-50 inline-flex items-center gap-2"
                >
                  {loadingMore ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  Load more templates
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
