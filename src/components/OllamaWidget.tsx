import React, { useState, useEffect } from 'react';
import { Bot, Cpu, Network, Play, RefreshCw, Server, X } from 'lucide-react';

interface OllamaModel {
    name: string;
    size: number;
    family: string;
}

export const OllamaWidget = () => {
    const [models, setModels] = useState<OllamaModel[]>([]);
    const [selectedModel, setSelectedModel] = useState('');
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchModels();
    }, []);

    const fetchModels = async () => {
        try {
            // Updated to match ModuSnap-LLM backend paths via Website gateway
            const res = await fetch('/api/llm/api/ollama-models');
            if (res.ok) {
                const data = await res.json();
                // Map from { models: ["m1", "m2"] } to internal state
                const mappedModels = (data.models || []).map((name: string) => ({
                    name,
                    size: 0,
                    family: 'unknown'
                }));
                setModels(mappedModels);
                if (mappedModels.length > 0) {
                    setSelectedModel(mappedModels[0].name);
                }
            }
        } catch (e) {
            console.error('Failed to fetch Ollama models', e);
        }
    };

    const generate = async () => {
        if (!prompt.trim() || !selectedModel) return;
        setLoading(true);
        setResponse('');
        setError(null);
        try {
            const res = await fetch('/api/llm/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ model: selectedModel, prompt, stream: false })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Generation failed');
            setResponse(data.response || '');
        } catch (e: any) {
            setError(e.message || 'Error communicating with local LLM');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col w-full max-w-sm bg-black/80 backdrop-blur-xl border border-violet-500/30 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(139,92,246,0.15)]">
            <div className="px-4 py-3 border-b border-violet-500/20 bg-gradient-to-r from-violet-900/40 to-transparent flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5 text-violet-400 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
                    <h3 className="text-white font-bold text-sm tracking-wide">Local LLM Node</h3>
                </div>
                <button onClick={fetchModels} className="text-gray-400 hover:text-white transition-colors">
                    <RefreshCw className="w-3.5 h-3.5" />
                </button>
            </div>

            <div className="p-4 space-y-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Model</label>
                    <select
                        value={selectedModel}
                        onChange={e => setSelectedModel(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg text-sm px-3 py-2 text-white focus:outline-none focus:border-violet-500/50 transition-colors"
                    >
                        {models.map(m => (
                            <option key={m.name} value={m.name} className="bg-gray-900">{m.name}</option>
                        ))}
                        {models.length === 0 && <option value="" disabled>No models found</option>}
                    </select>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Prompt</label>
                    <textarea
                        value={prompt}
                        onChange={e => setPrompt(e.target.value)}
                        placeholder="Ask the local model..."
                        rows={3}
                        className="w-full bg-white/5 border border-white/10 rounded-lg text-sm px-3 py-2 text-white focus:outline-none focus:border-violet-500/50 transition-colors resize-none"
                    />
                </div>

                <button
                    onClick={generate}
                    disabled={loading || !selectedModel || !prompt.trim()}
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-lg font-bold text-sm bg-violet-600/30 text-violet-200 border border-violet-500/50 hover:bg-violet-600/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] disabled:opacity-50 transition-all"
                >
                    {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                    {loading ? 'Generating...' : 'Execute Prompt'}
                </button>

                {error && (
                    <div className="text-xs text-red-400 bg-red-900/20 border border-red-500/30 rounded-lg px-3 py-2">
                        {error}
                    </div>
                )}

                {response && (
                    <div className="mt-2 space-y-1">
                        <label className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Output</label>
                        <div className="w-full bg-black/40 border border-violet-500/20 rounded-lg text-xs px-3 py-2 text-gray-300 max-h-40 overflow-y-auto whitespace-pre-wrap">
                            {response}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
