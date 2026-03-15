import React, { useState, useEffect } from 'react';
import { X, Save, Upload, Trash2, FolderSync, ExternalLink } from 'lucide-react';
import { Node, Edge } from '@xyflow/react';

interface WorkflowsModalProps {
    isOpen: boolean;
    onClose: () => void;
    nodes: Node[];
    edges: Edge[];
    setNodes: (nodes: Node[]) => void;
    setEdges: (edges: Edge[]) => void;
}

interface SavedWorkflow {
    id: string;
    name: string;
    date: string;
    nodes: Node[];
    edges: Edge[];
}

export default function WorkflowsModal({ isOpen, onClose, nodes, edges, setNodes, setEdges }: WorkflowsModalProps) {
    const [savedWorkflows, setSavedWorkflows] = useState<SavedWorkflow[]>([]);
    const [newWorkflowName, setNewWorkflowName] = useState('');
    const [saving, setSaving] = useState(false);

    const loadWorkflows = async () => {
        try {
            const res = await fetch('/api/workflows', { cache: 'no-store' });
            const data = await res.json();
            setSavedWorkflows(Array.isArray(data?.workflows) ? data.workflows : []);
        } catch (e) {
            console.error('Failed to load workflows', e);
        }
    };

    useEffect(() => {
        if (isOpen) {
            loadWorkflows();
        }
    }, [isOpen]);

    const saveWorkflow = async () => {
        if (!newWorkflowName.trim()) return;
        setSaving(true);
        try {
            const res = await fetch('/api/workflows', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: newWorkflowName.trim(),
                    nodes,
                    edges
                })
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err?.error || 'Failed to save workflow');
            }
            setNewWorkflowName('');
            await loadWorkflows();
        } catch (e) {
            console.error('Failed to save workflow', e);
        } finally {
            setSaving(false);
        }
    };

    const loadWorkflow = (wf: SavedWorkflow) => {
        setNodes(wf.nodes);
        setEdges(wf.edges);
        onClose();
    };

    const openWorkflowInNewTab = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        window.open(`/?workflow=${encodeURIComponent(id)}`, '_blank', 'noopener,noreferrer');
    };

    const deleteWorkflow = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            await fetch(`/api/workflows/${encodeURIComponent(id)}`, { method: 'DELETE' });
            await loadWorkflows();
        } catch (err) {
            console.error('Failed to delete workflow', err);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050510]/80 backdrop-blur-md p-8">
            <div className="bg-gradient-to-b from-[#0a0f1a]/95 to-[#000000]/95 backdrop-blur-3xl border border-purple-500/30 rounded-3xl w-[600px] h-[70vh] flex flex-col shadow-[0_30px_100px_rgba(168,85,247,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5 border-b border-purple-500/20 shrink-0 bg-gradient-to-r from-purple-900/30 via-transparent to-transparent">
                    <h2 className="text-sm font-extrabold text-white flex items-center uppercase tracking-wider drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                        <FolderSync className="w-5 h-5 mr-3 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                        My Workflows
                    </h2>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-black/40 hover:bg-purple-900/60 border border-white/10 hover:border-purple-500/60 text-gray-400 hover:text-white transition-all flex items-center justify-center">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="p-6 border-b border-purple-500/10 shrink-0 bg-black/20">
                    <label className="text-[11px] font-bold text-purple-300/60 uppercase tracking-widest mb-3 block">Save Current Canvas</label>
                    <div className="flex space-x-3">
                        <input
                            type="text"
                            placeholder="Workflow Name..."
                            value={newWorkflowName}
                            onChange={(e) => setNewWorkflowName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && saveWorkflow()}
                            className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-purple-500/60 focus:bg-white/5 transition-all placeholder-gray-600"
                        />
                        <button
                            onClick={saveWorkflow}
                            disabled={!newWorkflowName.trim() || nodes.length === 0 || saving}
                            className="flex items-center px-5 py-2.5 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-900/50 disabled:text-purple-300/50 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)] disabled:shadow-none hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]"
                        >
                            <Save className="w-4 h-4 mr-2" />
                            {saving ? 'Saving...' : 'Save'}
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-3 custom-scrollbar bg-black/40">
                    {savedWorkflows.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-purple-200/50 space-y-4">
                            <div className="w-16 h-16 rounded-full border border-dashed border-purple-500/30 flex items-center justify-center bg-purple-500/5">
                                <Upload className="w-8 h-8 text-purple-400/50" />
                            </div>
                            <p className="text-sm font-medium tracking-wide">No saved workflows yet.</p>
                        </div>
                    ) : (
                        savedWorkflows.map(wf => (
                            <div
                                key={wf.id}
                                onClick={() => loadWorkflow(wf)}
                                className="group flex items-center justify-between p-4 bg-gradient-to-r from-white/[0.02] to-black/40 border border-white/5 rounded-2xl hover:border-purple-500/40 hover:from-purple-500/[0.05] cursor-pointer transition-all shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]"
                            >
                                <div>
                                    <h3 className="font-bold text-gray-200 group-hover:text-purple-200 transition-colors drop-shadow-sm">{wf.name}</h3>
                                    <p className="text-[11px] text-gray-500 mt-1.5 font-medium">{wf.nodes.length} nodes • <span className="text-purple-300/50">{wf.date}</span></p>
                                </div>
                                <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity gap-1">
                                    <button
                                        onClick={(e) => openWorkflowInNewTab(wf.id, e)}
                                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/20 rounded-full transition-all border border-transparent hover:border-cyan-500/30"
                                        title="Open in new tab"
                                    >
                                        <ExternalLink className="w-3.5 h-3.5" />
                                    </button>
                                    <div className="w-px h-4 bg-white/10 mx-1"></div>
                                    <button
                                        onClick={(e) => deleteWorkflow(wf.id, e)}
                                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-rose-400 hover:bg-rose-500/20 rounded-full transition-all border border-transparent hover:border-rose-500/30"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
